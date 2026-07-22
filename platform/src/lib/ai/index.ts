import "server-only";
import Anthropic from "@anthropic-ai/sdk";

/**
 * AI service seam.
 *
 * Server-side only. Four capabilities back the learning loop:
 *   - `chat`         : converse with Claude (tutor / hints).
 *   - `respond`      : answer a learner's drill prompt (the MODEL RESPONSE panel).
 *   - `judge`        : score a learner's prompt against a rubric.
 *   - `countTokens`  : count tokens for the token-visualizer engine.
 *
 * When `MOCK_AI === 'true'` (the default in local dev) every function returns
 * deterministic, realistic mock data derived from simple heuristics, so the
 * demo feels alive without an API key or network calls. Set `MOCK_AI=false`
 * and provide `ANTHROPIC_API_KEY` to hit the real Anthropic API.
 */

/** Model used for scoring and token counting — fast and cheap. */
const JUDGE_MODEL = "claude-haiku-4-5-20251001";
/** Model used for open-ended chat. */
const CHAT_MODEL = "claude-sonnet-5";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatOptions {
  /** Optional system prompt to steer the tutor persona. */
  system?: string;
  /** Max tokens for the response. Defaults to a chat-appropriate value. */
  maxTokens?: number;
}

/** A single dimension of a judging rubric (mirrors the content schema). */
export interface RubricDimension {
  dimension: string;
  description: string;
  weight: number;
}

export interface JudgeResult {
  /** Overall score, 0-100. */
  score: number;
  /** Per-dimension scores, 0-100, keyed by dimension name. */
  dimensionScores: Record<string, number>;
  /** Human-readable feedback for the learner. */
  feedback: string;
}

let warnedMockCoupling = false;

/**
 * Whether the AI seam is running on deterministic mocks (no API key, no network).
 * Exported so route handlers can tell the client — e.g. the token visualizer
 * hides its "Claude actually counts" line in mock mode so no vendor name is ever
 * attached to a simulated number (learner-ui.md §5.1c).
 *
 * STRUCTURAL COUPLING (HIGH-1) — real AI spend requires real auth. This mirrors
 * the DEV_MAILBOX↔MOCK_AUTH guard: whenever auth is mocked (MOCK_AUTH==='true'),
 * every visitor shares the anonymous `user-demo` session and its single budget
 * bucket, so running the real model would be anonymous real Anthropic spend +
 * a trivial DoS of the shared cap. So mock AUTH forces mock AI regardless of
 * MOCK_AI: a config slip (MOCK_AI=false while MOCK_AUTH=true) can never reach the
 * real model. Real AI runs ONLY when MOCK_AI=false AND MOCK_AUTH=false together.
 */
export function isMockAi(): boolean {
  const mockAuth = process.env.MOCK_AUTH === "true";
  const mockAi = process.env.MOCK_AI === "true";
  if (mockAuth && !mockAi && !warnedMockCoupling) {
    warnedMockCoupling = true;
    console.warn(
      "[ai] MOCK_AI=false with MOCK_AUTH=true is unsafe (real spend behind the " +
        "shared anonymous demo session); forcing mock AI. Set MOCK_AUTH=false to " +
        "enable real AI.",
    );
  }
  return mockAi || mockAuth;
}

let cachedClient: Anthropic | null = null;
function client(): Anthropic {
  // Hard structural backstop for HIGH-1: never even construct the real Anthropic
  // client while auth is mocked. This path is unreachable in normal operation
  // (isMockAi() forces mock under mock auth so every capability returns mock
  // before reaching here), but it guarantees the invariant if a future code path
  // ever forgets the isMockAi() check.
  if (process.env.MOCK_AUTH === "true") {
    throw new Error(
      "Refusing to use the real Anthropic model while MOCK_AUTH=true. Real AI " +
        "requires real auth (set MOCK_AUTH=false and MOCK_AI=false together).",
    );
  }
  if (!cachedClient) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error(
        "ANTHROPIC_API_KEY is not set. Set it in platform/.env.local, or set MOCK_AI=true to use mock AI.",
      );
    }
    cachedClient = new Anthropic({ apiKey });
  }
  return cachedClient;
}

/* -------------------------------------------------------------------------- */
/* Deterministic mock helpers                                                 */
/* -------------------------------------------------------------------------- */

/** Small deterministic hash so mock output varies by input but is stable. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

/* -------------------------------------------------------------------------- */
/* chat                                                                       */
/* -------------------------------------------------------------------------- */

export async function chat(
  messages: ChatMessage[],
  opts: ChatOptions = {},
): Promise<string> {
  if (isMockAi()) {
    const last = messages[messages.length - 1]?.content ?? "";
    return (
      `(mock tutor) You said: "${last.slice(0, 120)}". ` +
      `Here's a thought: try being more specific about the audience and the ` +
      `desired format — that usually sharpens a prompt the most.`
    );
  }

  const response = await client().messages.create({
    model: CHAT_MODEL,
    max_tokens: opts.maxTokens ?? 1024,
    system: opts.system,
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  });

  return response.content
    .filter((block) => block.type === "text")
    .map((block) => (block as Anthropic.TextBlock).text)
    .join("");
}

/* -------------------------------------------------------------------------- */
/* respond                                                                    */
/* -------------------------------------------------------------------------- */

/** Optional context so a response is grounded in the drill's brief. */
export interface RespondContext {
  /** The drill scenario the learner is prompting for. */
  scenario?: string;
  /** What the learner was asked to produce. */
  instructions?: string;
  /** Screen id, accepted for provenance. */
  screenId?: string;
}

export interface RespondResult {
  /** The model's answer to the learner's prompt. */
  text: string;
  /** True when the text is canned mock output, not a real model response. */
  simulated: boolean;
}

/**
 * Answer a learner's drill prompt as a model would — powers the drill's
 * on-demand MODEL RESPONSE panel (learner-ui.md §4). Load-on-demand upstream, so
 * this only runs when the learner asks to see it.
 *
 * In mock mode returns a plausible, deterministic canned answer derived from the
 * scenario and prompt, flagged `simulated: true` so the UI can badge it. In real
 * mode it delegates to `chat()`.
 */
export async function respond(
  prompt: string,
  context: RespondContext = {},
): Promise<RespondResult> {
  if (isMockAi()) {
    return { text: mockResponse(prompt, context), simulated: true };
  }

  const system =
    "You are a capable assistant fulfilling a user's request as part of a " +
    "prompt-engineering practice exercise. Answer the user's prompt directly " +
    "and concisely, exactly as they asked. Do not critique or grade the prompt." +
    (context.scenario ? `\n\nScenario context: ${context.scenario}` : "");

  const text = await chat([{ role: "user", content: prompt }], {
    system,
    maxTokens: 700,
  });
  return { text, simulated: false };
}

/**
 * Deterministic mock answer. Reflects the learner's prompt and the scenario so
 * the panel feels alive without a network call. Kept obviously plausible but the
 * `(simulated response)` prefix + the `simulated` flag keep it honest.
 */
function mockResponse(prompt: string, context: RespondContext): string {
  const trimmed = prompt.trim();
  const bulletable = /\b(checklist|steps?|list|recap|summary|bullets?)\b/i.test(
    trimmed + " " + (context.instructions ?? ""),
  );
  const topic = context.scenario
    ? context.scenario.replace(/\s+/g, " ").trim().slice(0, 140)
    : "your request";

  const body = bulletable
    ? [
        "1. Lead item — the single most important point, stated first.",
        "2. Supporting detail, kept short and imperative.",
        "3. A second concrete step or fact.",
        "4. Any caveat, safety note, or follow-up to flag.",
      ].join("\n")
    : "Here is a concise, well-structured answer to your prompt. It leads with " +
      "the key point, stays on the requested topic, and matches the audience and " +
      "format your prompt specified.";

  return (
    `(simulated response)\n\n` +
    `Responding to: ${topic}\n\n` +
    `${body}\n\n` +
    `— This is illustrative output for practice; connect a real model to see an ` +
    `actual answer to your exact prompt.`
  );
}

/* -------------------------------------------------------------------------- */
/* judge                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Score a learner's prompt against a rubric.
 *
 * Mock scoring uses cheap, legible heuristics (length, structure, specificity
 * signals) so scores feel earned and vary sensibly by input.
 */
export async function judge(
  prompt: string,
  rubric: RubricDimension[],
): Promise<JudgeResult> {
  if (isMockAi()) {
    return mockJudge(prompt, rubric);
  }

  const rubricText = rubric
    .map(
      (r, i) =>
        `${i + 1}. ${r.dimension} (weight ${r.weight}): ${r.description}`,
    )
    .join("\n");

  const system =
    "You are a strict but fair prompt-engineering judge. Score the learner's " +
    "prompt against each rubric dimension from 0-100. Respond with ONLY a JSON " +
    'object of the form {"dimensionScores": {"<dimension>": <0-100>, ...}, ' +
    '"feedback": "<one short paragraph>"}. Do not include any other text.';

  const response = await client().messages.create({
    model: JUDGE_MODEL,
    max_tokens: 1024,
    system,
    messages: [
      {
        role: "user",
        content:
          `Rubric:\n${rubricText}\n\n` +
          `Learner's prompt:\n"""\n${prompt}\n"""`,
      },
    ],
  });

  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => (block as Anthropic.TextBlock).text)
    .join("");

  let parsed: { dimensionScores?: Record<string, number>; feedback?: string };
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error(`Judge returned non-JSON response: ${text.slice(0, 200)}`);
  }

  const dimensionScores: Record<string, number> = {};
  let weightedSum = 0;
  let weightTotal = 0;
  for (const r of rubric) {
    const raw = parsed.dimensionScores?.[r.dimension] ?? 0;
    const s = clamp(Math.round(raw), 0, 100);
    dimensionScores[r.dimension] = s;
    weightedSum += s * r.weight;
    weightTotal += r.weight;
  }

  return {
    score: weightTotal > 0 ? Math.round(weightedSum / weightTotal) : 0,
    dimensionScores,
    feedback: parsed.feedback ?? "",
  };
}

function mockJudge(prompt: string, rubric: RubricDimension[]): JudgeResult {
  const trimmed = prompt.trim();
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const sentences = trimmed.split(/[.!?]+/).filter((s) => s.trim()).length;
  const hasStructure = /[\n\-*:]|\d\./.test(prompt);
  const specificity = (prompt.match(/\b(format|audience|tone|example|step|constraint|because|specifically)\b/gi) ?? []).length;

  const dimensionScores: Record<string, number> = {};
  let weightedSum = 0;
  let weightTotal = 0;

  for (const r of rubric) {
    // Base signal from overall prompt quality heuristics.
    const lengthScore = clamp(40 + words * 2, 30, 95);
    const structureScore = hasStructure ? 88 : 62;
    const specificityScore = clamp(55 + specificity * 12, 40, 96);
    const clarityScore = clamp(90 - Math.abs(sentences * 8 - 40), 45, 95);

    // Blend the signals, then nudge deterministically by dimension so each
    // rubric row gets a distinct-but-stable score.
    const blend = Math.round(
      (lengthScore + structureScore + specificityScore + clarityScore) / 4,
    );
    const nudge = (hash(r.dimension + trimmed) % 15) - 7;
    const s = clamp(blend + nudge, 0, 100);

    dimensionScores[r.dimension] = s;
    weightedSum += s * r.weight;
    weightTotal += r.weight;
  }

  const score = weightTotal > 0 ? Math.round(weightedSum / weightTotal) : 0;

  let feedback: string;
  if (score >= 85) {
    feedback =
      "(mock judge) Strong prompt — clear intent, good structure, and specific " +
      "constraints. Tightening the requested output format would make it even better.";
  } else if (score >= 65) {
    feedback =
      "(mock judge) Solid attempt. Add more specificity about the audience and " +
      "desired format, and break the request into explicit steps to raise your score.";
  } else {
    feedback =
      "(mock judge) This prompt is too vague. State who the output is for, what " +
      "format you want, and give at least one concrete constraint or example.";
  }

  return { score, dimensionScores, feedback };
}

/* -------------------------------------------------------------------------- */
/* countTokens                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Count the tokens in a piece of text (for the token-visualizer engine).
 *
 * Mock mode uses a ~4-chars-per-token approximation, which is close enough for
 * teaching. Real mode uses the Anthropic count-tokens API.
 */
export async function countTokens(text: string): Promise<number> {
  if (isMockAi()) {
    // Rough heuristic: ~4 characters per token, min 1 for non-empty text.
    const approx = Math.ceil(text.length / 4);
    return text.length === 0 ? 0 : Math.max(1, approx);
  }

  const response = await client().messages.countTokens({
    model: JUDGE_MODEL,
    messages: [{ role: "user", content: text }],
  });
  return response.input_tokens;
}
