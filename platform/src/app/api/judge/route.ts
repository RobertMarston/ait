import { NextResponse } from "next/server";
import { z } from "zod";
import { judge } from "@/lib/ai";
import { getSession } from "@/lib/auth";
import { enforceBudget, estimateTokens } from "@/lib/ai/budget";

/**
 * POST /api/judge
 *
 * Scores a learner's prompt against a screen's rubric via the AI seam
 * (`src/lib/ai` `judge`). Server-side only — the seam is `import "server-only"`
 * and holds the API key. Behaves identically in MOCK_AI and real mode from the
 * client's perspective: same request, same JSON response shape.
 */

const rubricDimensionSchema = z.object({
  dimension: z.string().min(1).max(80),
  description: z.string().min(1).max(500),
  weight: z.number().positive().max(1000),
});

const bodySchema = z.object({
  prompt: z.string().min(1, "prompt is required").max(20_000),
  rubric: z.array(rubricDimensionSchema).min(1).max(8),
  /** Optional screen context — accepted for provenance, not required by mock. */
  screenId: z.string().max(120).optional(),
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
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 },
    );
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
    estimateTokens(parsed.data.prompt, 512),
  );
  if (!budget.ok) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please try again later." },
      { status: 429, headers: { "Retry-After": String(budget.retryAfter ?? 60) } },
    );
  }

  try {
    const result = await judge(parsed.data.prompt, parsed.data.rubric);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    // M3: static client error; details stay server-side only.
    console.error("[api/judge] error:", err);
    return NextResponse.json({ error: "Request failed." }, { status: 500 });
  }
}
