import type { ProgressState } from "./types";

/**
 * Demo seed — the first-run baseline the stakeholder sees, and the state a
 * "Reset demo" returns to. Personal progress is empty (no screens complete, 0
 * earned XP); the *team* and *streak* are seeded so the demo feels alive on the
 * very first paint, per the endowed-progress and non-punitive-streak design.
 */

/** Progress-state schema version. */
export const PROGRESS_VERSION = 1;

/**
 * Seeded team XP. Places the team mid-construction on first run — stage 3 of 6
 * ("Deck"), ~38% toward stage 4 — the endowed-progress effect from
 * learner-ui.md §7. (Thresholds: reach stage 3 at 2400, stage 4 at 3200.)
 * The learner's earned XP adds on top of this, and can visibly cross a stage.
 */
export const SEED_TEAM_XP = 2700;

/** Teammates' XP contributed "today", shown above the learner's own slice. */
export const TEAM_TODAY_BASELINE = 240;

/** Presence tally a returning demo learner starts with ("present 5 days"). */
export const PRESENCE_SEED_DAYS = 5;

export function seedState(): ProgressState {
  return {
    v: PROGRESS_VERSION,
    screens: {},
    drills: {},
    lessonBonus: {},
    moduleBonus: {},
    quizFirstTry: {},
    earnedXp: 0,
    teamXp: SEED_TEAM_XP,
    // Presence tally is seeded (and re-seeded on reset) so the streak reads
    // "present 5 days" from first paint; markActiveToday() stamps today's date.
    streak: {
      activeDays: PRESENCE_SEED_DAYS,
      currentRun: PRESENCE_SEED_DAYS,
      lastActiveDate: "",
    },
    today: { date: "", xp: 0 },
  };
}
