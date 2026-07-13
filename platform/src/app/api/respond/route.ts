import { NextResponse } from "next/server";
import { z } from "zod";
import { respond } from "@/lib/ai";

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
    const result = await respond(
      parsed.data.prompt,
      parsed.data.screenContext ?? {},
    );
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Response failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
