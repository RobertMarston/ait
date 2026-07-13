import { z } from "zod";

/**
 * Content pack schema for Scaffold curriculum.
 *
 * A content pack is a self-contained unit of curriculum authored by the
 * curriculum team and shipped as JSON. It consists of a `manifest` describing
 * the pack and an ordered list of `lessons`, each made up of `screens`. A
 * screen is one interactive unit rendered by a matching exercise engine
 * (see `src/engines`). Screens are a discriminated union on `kind`.
 *
 * `loadPack` validates untrusted JSON against this schema and fails loudly, so
 * that malformed content is caught at load time rather than surfacing as a
 * broken screen mid-lesson.
 */

/** Curriculum levels. 101 -> 401 are the core track; 'addon' packs are optional. */
export const levelSchema = z.union([
  z.literal(101),
  z.literal(201),
  z.literal(301),
  z.literal(401),
  z.literal("addon"),
]);
export type Level = z.infer<typeof levelSchema>;

/** A single scored dimension of a prompt-drill rubric. */
export const rubricDimensionSchema = z.object({
  dimension: z.string().min(1),
  description: z.string().min(1),
  /** Relative weight of this dimension in the aggregate score. */
  weight: z.number().positive(),
});
export type RubricDimension = z.infer<typeof rubricDimensionSchema>;

/**
 * A resolved citation for a screen. Produced when the Research & Validation
 * audit resolves an inline `[CITE: ...]` marker into a numbered reference. The
 * numbered `[n]` markers stay inline in the screen prose; this list renders as a
 * footnote panel (see content-model.md §2.1) and does not count against the
 * lesson word budget. `pendingVerification` flags a source that could not be
 * machine-verified (it 403s automated fetching) and belongs on the
 * pre-publication checklist.
 */
export const sourceSchema = z.object({
  n: z.number().int().positive(),
  name: z.string().min(1),
  url: z.string().min(1),
  pendingVerification: z.boolean().optional(),
});
export type Source = z.infer<typeof sourceSchema>;

/**
 * Fields shared by every screen kind.
 *
 * The audit-metadata fields (`sources`, `factsVersion`, `asOf`) are optional and
 * additive, so packs authored before they existed (e.g. `sample-101.json`) still
 * validate. They live on the shared base rather than a single kind because any
 * screen can carry citations or a freshness stamp.
 */
const screenBase = {
  id: z.string().min(1),
  title: z.string().min(1),
  /** XP awarded for completing this screen. */
  xp: z.number().int().nonnegative(),
  /** Resolved Sources list rendered as a footnote panel. */
  sources: z.array(sourceSchema).optional(),
  /**
   * `YYYY-MM` stamp on fast-changing screens (model specs, pricing multiples).
   * Puts the screen on the quarterly refresh list.
   */
  factsVersion: z
    .string()
    .regex(/^\d{4}-\d{2}$/, "factsVersion must be formatted YYYY-MM")
    .optional(),
  /**
   * Visible "as of" attribution for vendor-positioning claims, e.g.
   * "As of July 2026." or "Vendor-stated strengths, as of July 2026."
   */
  asOf: z.string().min(1).optional(),
};

/**
 * Opt-in depth for the curious (content-model.md §2.1). A titled,
 * collapsed-by-default expandable that a lesson screen may additionally carry.
 * The screen must teach its one concept completely without it; opening it earns
 * **no XP**. New factual claims inside `body` follow the same citation lifecycle
 * as the screen body, so `goDeeper` may carry its own resolved `sources` list.
 */
export const goDeeperSchema = z.object({
  /** Short, curiosity-hooking title. Optional; the UI supplies a default. */
  title: z.string().min(1).optional(),
  /** Markdown, ≤150 words. Required — a `goDeeper` with no body is meaningless. */
  body: z.string().min(1),
  /** Resolved Sources for claims that live only in the deeper dive. */
  sources: z.array(sourceSchema).optional(),
});
export type GoDeeper = z.infer<typeof goDeeperSchema>;

/** A read-only teaching screen rendered from markdown. */
export const lessonScreenSchema = z.object({
  ...screenBase,
  kind: z.literal("lesson"),
  body: z.string().min(1),
  /** Optional opt-in depth section (content-model.md §2.1). No XP for opening. */
  goDeeper: goDeeperSchema.optional(),
});

/** A multiple-choice knowledge check. */
export const quizScreenSchema = z.object({
  ...screenBase,
  kind: z.literal("quiz"),
  question: z.string().min(1),
  choices: z.array(z.string().min(1)).min(2),
  correctIndex: z.number().int().nonnegative(),
  explanation: z.string().min(1),
});

/** A live prompting exercise scored by the LLM judge against a rubric. */
export const promptDrillScreenSchema = z.object({
  ...screenBase,
  kind: z.literal("prompt-drill"),
  scenario: z.string().min(1),
  instructions: z.string().min(1),
  rubric: z.array(rubricDimensionSchema).min(1),
  exampleGoodPrompt: z.string().min(1),
});

/** An interactive tokenizer visualization screen. */
export const tokenVisualizerScreenSchema = z.object({
  ...screenBase,
  kind: z.literal("token-visualizer"),
  initialText: z.string().min(1),
  teachingPoints: z.array(z.string().min(1)).min(1),
});

/** All screen kinds, discriminated on `kind`. */
export const screenSchema = z.discriminatedUnion("kind", [
  lessonScreenSchema,
  quizScreenSchema,
  promptDrillScreenSchema,
  tokenVisualizerScreenSchema,
]);
export type Screen = z.infer<typeof screenSchema>;
export type ScreenKind = Screen["kind"];

/** An ordered sequence of screens. */
export const lessonSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  screens: z.array(screenSchema).min(1),
});
export type Lesson = z.infer<typeof lessonSchema>;

/** Pack-level metadata. */
export const manifestSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  level: levelSchema,
  description: z.string().min(1),
  /** Pack ids that should be completed before this one. */
  prerequisites: z.array(z.string().min(1)),
  /** Total XP available across all screens in the pack. */
  xpTotal: z.number().int().nonnegative(),
  /**
   * Optional editorial note about the pack (e.g. that it is a preview subset of
   * a larger module, or an early-shipping bridge). Additive and optional so it
   * does not disturb existing packs.
   */
  note: z.string().min(1).optional(),
});
export type Manifest = z.infer<typeof manifestSchema>;

/** A complete content pack: manifest + lessons. */
export const contentPackSchema = z.object({
  manifest: manifestSchema,
  lessons: z.array(lessonSchema).min(1),
});
export type ContentPack = z.infer<typeof contentPackSchema>;

/**
 * Validate untrusted JSON against the content-pack schema.
 *
 * Fails loudly: throws an Error with a readable, aggregated list of validation
 * issues (including the path to each bad field) when validation fails. Real
 * content packs arrive from the curriculum team; this is the single choke point
 * that guarantees anything reaching the engines is well-formed.
 */
export function loadPack(json: unknown): ContentPack {
  const result = contentPackSchema.safeParse(json);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => {
        const path = issue.path.length ? issue.path.join(".") : "<root>";
        return `  - ${path}: ${issue.message}`;
      })
      .join("\n");
    throw new Error(`Invalid content pack:\n${issues}`);
  }
  return result.data;
}
