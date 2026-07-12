/**
 * XP economy + derived progression math.
 *
 * Values come straight from docs/curriculum/content-model.md §3 (XP economy)
 * and docs/design/learner-ui.md §6/§7 (level bar + team-build stages). Keeping
 * them in one pure, dependency-free module means the store, the header, the
 * team panel and the engines all agree on the numbers — and a future D1-backed
 * store reuses this untouched.
 */

/* ----------------------------------------------------------------- bonuses --- */

/** Modifiers from content-model.md §3. Base per-screen XP lives on each screen. */
export const XP = {
  /** +5 for a correct quiz answer with no retries. */
  QUIZ_FIRST_TRY_BONUS: 5,
  /** +15 for a drill whose best score reaches this threshold. */
  DRILL_MASTERY_BONUS: 15,
  DRILL_MASTERY_THRESHOLD: 90,
  /** Passing score for a drill (not a gate — XP is never gatekeeping). */
  DRILL_PASS: 70,
  /** +25 for finishing every screen in a lesson. */
  LESSON_COMPLETE_BONUS: 25,
  /** +100 for finishing every screen in a pack/module. */
  MODULE_COMPLETE_BONUS: 100,
} as const;

/* ------------------------------------------------------------------ levels --- */

/**
 * Cumulative XP levels. The header bar is intentionally shown part-full toward
 * the next level (e.g. "1,840 / 2,100"), never reset to empty — the endowed-
 * progress framing from learner-ui.md §6. `xpMax` is the cumulative XP at which
 * the next level is reached, so `value/xpMax` reads as "partway up the next
 * level".
 */
export interface LevelInfo {
  level: number;
  /** Cumulative XP (the learner's earned total). */
  value: number;
  /** Cumulative XP threshold of the next level. */
  xpMax: number;
}

/** XP needed to advance *from* level `l` to `l + 1`. Grows 150 per level. */
function levelStep(l: number): number {
  return 300 + (l - 1) * 150;
}

export function levelInfo(totalXp: number): LevelInfo {
  const xp = Math.max(0, Math.floor(totalXp));
  let level = 1;
  let base = 0;
  let step = levelStep(level);
  while (xp >= base + step) {
    base += step;
    level += 1;
    step = levelStep(level);
  }
  return { level, value: xp, xpMax: base + step };
}

/* --------------------------------------------------------------- team build --- */

/**
 * Cumulative team-XP thresholds to *reach* each of the 7 build stages (0–6).
 * Bands are deliberately modest so a good demo session can visibly cross a
 * threshold and trigger a stage-up celebration, while the numbers still read as
 * a shared team total.
 */
export const TEAM_STAGE_THRESHOLDS = [0, 600, 1400, 2400, 3200, 4200, 5400] as const;
export const TEAM_MAX_STAGE = TEAM_STAGE_THRESHOLDS.length - 1; // 6

export interface TeamStageInfo {
  stage: number;
  /** % toward the next stage (0–100). Never reset to 0 in the panel. */
  progressToNext: number;
  value: number;
  /** Team XP threshold of the next stage (or the final threshold at stage 6). */
  max: number;
}

export function teamStageInfo(teamXp: number): TeamStageInfo {
  const xp = Math.max(0, Math.floor(teamXp));
  let stage = 0;
  for (let i = 0; i < TEAM_STAGE_THRESHOLDS.length; i++) {
    if (xp >= TEAM_STAGE_THRESHOLDS[i]) stage = i;
  }
  if (stage >= TEAM_MAX_STAGE) {
    return {
      stage: TEAM_MAX_STAGE,
      progressToNext: 100,
      value: xp,
      max: TEAM_STAGE_THRESHOLDS[TEAM_MAX_STAGE],
    };
  }
  const lo = TEAM_STAGE_THRESHOLDS[stage];
  const hi = TEAM_STAGE_THRESHOLDS[stage + 1];
  const progressToNext = ((xp - lo) / (hi - lo)) * 100;
  return { stage, progressToNext, value: xp, max: hi };
}
