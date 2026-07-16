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
  // Electives & add-ons — after the core ladder; each gates only on core-101,
  // so they unlock as soon as Foundations is done (or immediately in demo mode).
  "elec-aec",
  "addon-copilot",
];

/** Track label (mono annotation voice) per pack. */
export const TRACK_NAME: Record<string, string> = {
  "core-101": "Foundations",
  "core-201": "Prompting",
  "core-301": "Governance",
  "core-401": "Advanced",
  "elec-aec": "Elective · AEC",
  "addon-copilot": "Add-on · Copilot",
};

/** Rough time-to-complete estimate for goal-gradient framing. */
export function estMinutes(screenCount: number): number {
  return Math.max(3, Math.round(screenCount * 1.5));
}

export function trackName(packId: string): string {
  return TRACK_NAME[packId] ?? "Track";
}
