import { NextResponse } from "next/server";
import { z } from "zod";
import { countTokens } from "@/lib/ai";

/**
 * POST /api/count-tokens
 *
 * Returns the token count for a piece of text via the AI seam
 * (`src/lib/ai` `countTokens`). Server-side only. Identical shape in MOCK_AI
 * (≈4 chars/token) and real mode (Anthropic count-tokens API).
 */

const bodySchema = z.object({
  text: z.string().max(20_000),
});

export async function POST(request: Request) {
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
    return NextResponse.json({ count }, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Token count failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
