import type { PackId } from "@/lib/content/registry";

/**
 * The learning path shown on the home screen: which packs appear, in order, and
 * the track each belongs to. `sample-101` stays registered (it proves the
 * content pipeline) but is intentionally omitted from the learner path.
 */
export const LEARNING_PATH: PackId[] = [
  "core-101",
  "core-201",
  "core-301",
  "core-401",
];

/** Track label (mono annotation voice) per pack. */
export const TRACK_NAME: Record<string, string> = {
  "core-101": "Foundations",
  "core-201": "Prompting",
  "core-301": "Governance",
  "core-401": "Advanced",
};

/** Rough time-to-complete estimate for goal-gradient framing. */
export function estMinutes(screenCount: number): number {
  return Math.max(3, Math.round(screenCount * 1.5));
}

export function trackName(packId: string): string {
  return TRACK_NAME[packId] ?? "Track";
}
