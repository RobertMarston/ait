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

/** Fields shared by every screen kind. */
const screenBase = {
  id: z.string().min(1),
  title: z.string().min(1),
  /** XP awarded for completing this screen. */
  xp: z.number().int().nonnegative(),
};

/** A read-only teaching screen rendered from markdown. */
export const lessonScreenSchema = z.object({
  ...screenBase,
  kind: z.literal("lesson"),
  body: z.string().min(1),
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
