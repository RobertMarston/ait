/**
 * Progression state shapes + the backend-agnostic store contract.
 *
 * See `index.ts` for how a Cloudflare D1 implementation would replace the
 * localStorage one without touching any caller.
 */

/** Per-screen completion + the base XP that was banked for it. */
export interface ScreenRecord {
  completed: boolean;
  xp: number;
}

/** Per-drill state: best-so-far is what the learner carries forward. */
export interface DrillRecord {
  attempts: number;
  /**
   * Overall score of the very FIRST scored attempt — recorded once and never
   * updated, so `bestScore - firstScore` measures learning on this drill.
   * Optional for backward compatibility: drill records persisted before this
   * field existed have no first-attempt data; treat missing as unknown (never
   * fake it from lastScore/bestScore).
   */
  firstScore?: number;
  bestScore: number;
  bestDimensions: Record<string, number>;
  lastScore: number;
  lastDimensions: Record<string, number>;
  /** Base drill XP banked (once, on first scored attempt). */
  completed: boolean;
  /** Mastery bonus banked (once, when best crosses the threshold). */
  masteryAwarded: boolean;
}

/**
 * Non-punitive streak. Presence only — a count of active days and the current
 * run. There is deliberately NO "lost"/"broken"/zeroed-with-shame field.
 */
export interface StreakState {
  activeDays: number;
  currentRun: number;
  /** YYYY-MM-DD of the last active day, or "" before the first ever visit. */
  lastActiveDate: string;
}

export interface ProgressState {
  /** Schema version — bump to invalidate stored state on breaking changes. */
  v: number;
  /** Completion + base XP, keyed by screen id (all kinds). */
  screens: Record<string, ScreenRecord>;
  /** Drill scores, keyed by drill screen id. */
  drills: Record<string, DrillRecord>;
  /** Lesson-completion bonus banked, keyed by lesson id. */
  lessonBonus: Record<string, boolean>;
  /** Module-completion bonus banked, keyed by pack id. */
  moduleBonus: Record<string, boolean>;
  /**
   * Whether each quiz was answered correctly on the very first check, keyed by
   * quiz screen id and recorded once at completion. Feeds the manager view's
   * go/no-go accuracy read. Optional for backward compatibility: states
   * persisted before this field existed simply have no first-try data (unknown,
   * not zero).
   */
  quizFirstTry?: Record<string, boolean>;
  /** The learner's earned XP (personal total). */
  earnedXp: number;
  /** Team XP — the seeded baseline plus every XP this learner has earned. */
  teamXp: number;
  streak: StreakState;
  /** Today's rolling XP gain (resets when the date rolls over). */
  today: { date: string; xp: number };
}

/* ------------------------------------------------------------ award results --- */

export type BonusKind =
  | "quiz-first-try"
  | "drill-mastery"
  | "lesson-complete"
  | "module-complete";

export interface Bonus {
  kind: BonusKind;
  label: string;
  xp: number;
}

/** What a completion call banked, so callers can raise the right toasts. */
export interface AwardResult {
  screenId: string;
  /** Total XP banked by this call (base + any bonuses). 0 if a no-op. */
  xpAwarded: number;
  bonuses: Bonus[];
  /** True if the screen was already complete (call was an idempotent no-op). */
  alreadyCompleted: boolean;
  lessonComplete: boolean;
  moduleComplete: boolean;
}

export interface DrillAwardResult extends AwardResult {
  bestScore: number;
  /** Overall score of the attempt just scored. */
  attemptScore: number;
  /** Overall score of the *previous* attempt, or null on the first attempt. */
  prevScore: number | null;
  /** Previous attempt's per-dimension scores, for computing deltas. */
  prevDimensions: Record<string, number> | null;
  attempts: number;
}

/* --------------------------------------------------------------- call inputs --- */

export interface ScreenCompletionContext {
  packId: string;
  lessonId: string;
  screenId: string;
  baseXp: number;
  /** All screen ids in the lesson — used to detect lesson completion. */
  lessonScreenIds: string[];
  /** All screen ids in the pack — used to detect module completion. */
  packScreenIds: string[];
}

export interface QuizCompletionInput extends ScreenCompletionContext {
  /** Correct on the very first check, with no retries. */
  firstTry: boolean;
}

export interface DrillCompletionInput extends ScreenCompletionContext {
  score: number;
  dimensionScores: Record<string, number>;
}

/**
 * The backend-agnostic progression store. The localStorage implementation is in
 * `localStore.ts`; a D1 implementation would satisfy the same interface (see
 * `index.ts`). The read side is a synchronous snapshot + subscribe pair so React
 * can bind it with `useSyncExternalStore`; a D1 store keeps an in-memory
 * snapshot and persists mutations in the background, preserving this shape.
 */
export interface ProgressStore {
  /** Current snapshot. Stable reference until a mutation occurs. */
  getState(): ProgressState;
  /** SSR/first-hydration snapshot (the seeded state, no persistence read). */
  getServerState(): ProgressState;
  subscribe(listener: () => void): () => void;

  /** Record today's presence (non-punitive streak). Idempotent per day. */
  markActiveToday(): void;

  /** Complete a lesson or token-visualizer screen. Idempotent. */
  completeScreen(input: ScreenCompletionContext): AwardResult;
  /** Complete a quiz (base XP + optional first-try bonus). Idempotent. */
  completeQuiz(input: QuizCompletionInput): AwardResult;
  /** Record a scored drill attempt (base once + mastery bonus once). */
  completeDrill(input: DrillCompletionInput): DrillAwardResult;

  /** Clear all progress back to the seeded demo baseline. */
  reset(): void;
}
