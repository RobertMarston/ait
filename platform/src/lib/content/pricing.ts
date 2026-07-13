import { z } from "zod";
import rawPricing from "@/content/pricing-config.json";

/**
 * Cost-comparison config for the token visualizer (learner-ui.md §5.1d).
 *
 * The content team owns the numbers; engineers own this reader. Prices MUST be
 * verified against provider public price sheets at content-release time and
 * `verified_at` updated then. The UI renders provenance (the `verified_at`
 * stamp) and a freshness warning once `today − verified_at > stale_after_days`.
 *
 * The honesty contract: if this file is missing or fails validation, the strip
 * is hidden entirely rather than guessing prices — a visibly-absent strip is
 * safer than a wrong number on a screen whose whole purpose is trust.
 */

/** One model row. Null prices mean "not published" — the row does not render. */
export const pricingModelSchema = z.object({
  /** Display name, e.g. "Claude Haiku 4.5". */
  name: z.string().min(1),
  /** Provider label, e.g. "Anthropic". */
  provider: z.string().min(1),
  /** USD per million input tokens, or null when not published. */
  inputPerMTok: z.number().nonnegative().nullable(),
  /** USD per million output tokens, or null when not published. */
  outputPerMTok: z.number().nonnegative().nullable(),
  /** Optional editorial note (e.g. an introductory-rate caveat). */
  notes: z.string().min(1).optional(),
});
export type PricingModel = z.infer<typeof pricingModelSchema>;

export const pricingConfigSchema = z.object({
  /** ISO date the prices were verified against provider price sheets. */
  verified_at: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "verified_at must be formatted YYYY-MM-DD"),
  /** Free-text provenance, surfaced in the footer. */
  source: z.string().min(1).optional(),
  /** Days after `verified_at` before the freshness warning shows. */
  stale_after_days: z.number().int().positive(),
  models: z.array(pricingModelSchema).min(1),
});
export type PricingConfig = z.infer<typeof pricingConfigSchema>;

/**
 * Validate the bundled pricing config. Returns `null` (never throws) when the
 * file is missing or malformed so the caller can hide-don't-guess.
 */
export function loadPricingConfig(): PricingConfig | null {
  const result = pricingConfigSchema.safeParse(rawPricing);
  return result.success ? result.data : null;
}

/** True once the config is older than its `stale_after_days` budget. */
export function isPricingStale(
  config: PricingConfig,
  now: Date = new Date(),
): boolean {
  const verified = new Date(`${config.verified_at}T00:00:00Z`);
  const ageDays = (now.getTime() - verified.getTime()) / 86_400_000;
  return ageDays > config.stale_after_days;
}
