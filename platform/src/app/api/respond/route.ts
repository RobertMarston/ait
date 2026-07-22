import { NextResponse } from "next/server";
import { z } from "zod";
import { respond } from "@/lib/ai";
import { getSession } from "@/lib/auth";
import { enforceBudget, estimateTokens } from "@/lib/ai/budget";

/**
 * POST /api/respond
 *
 * Answers a learner's drill prompt as a model would — backs the drill's
 * on-demand MODEL RESPONSE panel (learner-ui.md §4). Server-side only: the AI
 * seam is `import "server-only"` and holds the API key. Load-on-demand from the
 * client, so this incurs no model cost unless the learner asks to see it.
 *
 * Response shape is identical in MOCK_AI and real mode: `{ text, simulated }`.
 * `simulated: true` marks canned mock output so the UI can badge it "Simulated".
 */

const bodySchema = z.object({
  prompt: z.string().min(1, "prompt is required").max(20_000),
  screenContext: z
    .object({
      scenario: z.string().max(4_000).optional(),
      instructions: z.string().max(4_000).optional(),
      screenId: z.string().max(120).optional(),
    })
    .optional(),
});

export async function POST(request: Request) {
  // Auth gate: on the deployed app (MOCK_AUTH=false) a valid session is required
  // so this AI endpoint can't be abused for cost once a real API key is live.
  // In mock auth, getSession() returns the demo user, so local dev is unchanged.
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request.", issues: z.treeifyError(parsed.error) },
      { status: 400 },
    );
  }

  // Per-user AI spend budget (gate M2). Identity is the session user id, never
  // caller-supplied. Over budget → 429 with Retry-After before any model call.
  const budget = await enforceBudget(
    session.user.id,
    "model",
    estimateTokens(parsed.data.prompt, 700),
  );
  if (!budget.ok) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please try again later." },
      { status: 429, headers: { "Retry-After": String(budget.retryAfter ?? 60) } },
    );
  }

  try {
    const result = await respond(
      parsed.data.prompt,
      parsed.data.screenContext ?? {},
    );
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    // M3: static client error; details stay server-side only.
    console.error("[api/respond] error:", err);
    return NextResponse.json({ error: "Request failed." }, { status: 500 });
  }
}
