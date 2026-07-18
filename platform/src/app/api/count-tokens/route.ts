import { NextResponse } from "next/server";
import { z } from "zod";
import { countTokens, isMockAi } from "@/lib/ai";
import { getSession } from "@/lib/auth";

/**
 * POST /api/count-tokens
 *
 * Returns the token count for a piece of text via the AI seam
 * (`src/lib/ai` `countTokens`). Server-side only. The response also carries a
 * `mock` flag so the token visualizer can hide its "Claude actually counts"
 * secondary line in mock mode — no vendor name on a simulated number
 * (learner-ui.md §5.1c). In MOCK_AI it's ≈4 chars/token; in real mode it's the
 * Anthropic count-tokens API.
 */

const bodySchema = z.object({
  text: z.string().max(20_000),
});

export async function POST(request: Request) {
  // Auth gate: on the deployed app (MOCK_AUTH=false) a valid session is required
  // so this AI endpoint can't be abused for cost once a real API key is live.
  // In mock auth, getSession() returns the demo user, so local dev is unchanged.
  if (!(await getSession())) {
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

  try {
    const count = await countTokens(parsed.data.text);
    return NextResponse.json({ count, mock: isMockAi() }, { status: 200 });
  } catch (err) {
    // M3: static client error; details stay server-side only.
    console.error("[api/count-tokens] error:", err);
    return NextResponse.json({ error: "Request failed." }, { status: 500 });
  }
}
