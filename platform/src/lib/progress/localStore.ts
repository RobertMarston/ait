import { XP } from "./economy";
import { PROGRESS_VERSION, PRESENCE_SEED_DAYS, seedState } from "./seed";
import type {
  AwardResult,
  Bonus,
  DrillAwardResult,
  DrillCompletionInput,
  DrillRecord,
  ProgressState,
  ProgressStore,
  QuizCompletionInput,
  ScreenCompletionContext,
} from "./types";

const STORAGE_KEY = "scaffold-progress";

function today(): string {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

function isDayAfter(prev: string, next: string): boolean {
  if (!prev) return false;
  const a = new Date(prev + "T00:00:00Z").getTime();
  const b = new Date(next + "T00:00:00Z").getTime();
  return b - a === 86_400_000;
}

/** All screen ids in the set present-and-completed in the given state? */
function allComplete(state: ProgressState, ids: string[]): boolean {
  return ids.length > 0 && ids.every((id) => state.screens[id]?.completed);
}

function freshDrill(): DrillRecord {
  return {
    attempts: 0,
    bestScore: 0,
    bestDimensions: {},
    lastScore: 0,
    lastDimensions: {},
    completed: false,
    masteryAwarded: false,
  };
}

/**
 * localStorage-backed progression store.
 *
 * Reads are a synchronous snapshot (`getState`) cached in memory and only
 * replaced on mutation, so React's `useSyncExternalStore` binds cleanly with no
 * tearing. Writes mutate a fresh state object, persist to localStorage, and
 * notify subscribers. On the server there is no window, so the cache stays the
 * seed and `getServerState` returns it for hydration-safe first render.
 */
class LocalProgressStore implements ProgressStore {
  private state: ProgressState;
  private readonly server: ProgressState;
  private listeners = new Set<() => void>();

  constructor() {
    this.server = seedState();
    this.state = this.load();
  }

  private load(): ProgressState {
    if (typeof window === "undefined") return seedState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return seedState();
      const parsed = JSON.parse(raw) as ProgressState;
      if (parsed?.v !== PROGRESS_VERSION) return seedState();
      return parsed;
    } catch {
      return seedState();
    }
  }

  private persist(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      /* storage unavailable — session-only state still works */
    }
  }

  /** Replace the snapshot (new reference), persist, and notify subscribers. */
  private commit(next: ProgressState): void {
    this.state = next;
    this.persist();
    for (const l of this.listeners) l();
  }

  getState(): ProgressState {
    return this.state;
  }

  getServerState(): ProgressState {
    return this.server;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  reset(): void {
    this.commit(seedState());
  }

  markActiveToday(): void {
    const t = today();
    const s = this.state;
    if (s.streak.lastActiveDate === t) return; // already counted today

    const next = structuredClone(s);
    if (!s.streak.lastActiveDate) {
      // First ever visit (or post-reset): endow the demo presence baseline.
      next.streak.activeDays = PRESENCE_SEED_DAYS;
      next.streak.currentRun = PRESENCE_SEED_DAYS;
    } else {
      next.streak.activeDays += 1;
      next.streak.currentRun = isDayAfter(s.streak.lastActiveDate, t)
        ? s.streak.currentRun + 1
        : 1; // a gap restarts the run at 1 — never a shamed zero
    }
    next.streak.lastActiveDate = t;
    next.today = { date: t, xp: 0 };
    this.commit(next);
  }

  /** Add XP to the personal total, the team total, and today's rolling gain. */
  private bank(next: ProgressState, amount: number): void {
    if (amount <= 0) return;
    const t = today();
    if (next.today.date !== t) next.today = { date: t, xp: 0 };
    next.earnedXp += amount;
    next.teamXp += amount;
    next.today.xp += amount;
  }

  /** Append lesson/module-completion bonuses once, mutating `next`. */
  private applyCompletionBonuses(
    next: ProgressState,
    input: ScreenCompletionContext,
    bonuses: Bonus[],
  ): { lessonComplete: boolean; moduleComplete: boolean } {
    const lessonComplete = allComplete(next, input.lessonScreenIds);
    const moduleComplete = allComplete(next, input.packScreenIds);

    if (lessonComplete && !next.lessonBonus[input.lessonId]) {
      next.lessonBonus[input.lessonId] = true;
      this.bank(next, XP.LESSON_COMPLETE_BONUS);
      bonuses.push({
        kind: "lesson-complete",
        label: "Lesson complete",
        xp: XP.LESSON_COMPLETE_BONUS,
      });
    }
    if (moduleComplete && !next.moduleBonus[input.packId]) {
      next.moduleBonus[input.packId] = true;
      this.bank(next, XP.MODULE_COMPLETE_BONUS);
      bonuses.push({
        kind: "module-complete",
        label: "Module complete",
        xp: XP.MODULE_COMPLETE_BONUS,
      });
    }
    return { lessonComplete, moduleComplete };
  }

  completeScreen(input: ScreenCompletionContext): AwardResult {
    return this.completeSimple(input, []);
  }

  completeQuiz(input: QuizCompletionInput): AwardResult {
    const bonuses: Bonus[] = [];
    const already = this.state.screens[input.screenId]?.completed ?? false;
    if (!already && input.firstTry) {
      bonuses.push({
        kind: "quiz-first-try",
        label: "First try",
        xp: XP.QUIZ_FIRST_TRY_BONUS,
      });
    }
    return this.completeSimple(input, bonuses, input.firstTry);
  }

  /** Shared path for lesson/token/quiz completion (base XP + optional bonuses). */
  private completeSimple(
    input: ScreenCompletionContext,
    preBonuses: Bonus[],
    /** For quizzes: whether the first check was correct, recorded once. */
    quizFirstTry?: boolean,
  ): AwardResult {
    const already = this.state.screens[input.screenId]?.completed ?? false;
    if (already) {
      return {
        screenId: input.screenId,
        xpAwarded: 0,
        bonuses: [],
        alreadyCompleted: true,
        lessonComplete: allComplete(this.state, input.lessonScreenIds),
        moduleComplete: allComplete(this.state, input.packScreenIds),
      };
    }

    const next = structuredClone(this.state);
    const before = next.earnedXp;
    const bonuses = [...preBonuses];

    next.screens[input.screenId] = { completed: true, xp: input.baseXp };
    if (quizFirstTry !== undefined) {
      // Recorded once at completion (the early-return above guarantees this
      // runs at most once per quiz). Older persisted states may lack the map.
      next.quizFirstTry = {
        ...(next.quizFirstTry ?? {}),
        [input.screenId]: quizFirstTry,
      };
    }
    this.bank(next, input.baseXp);
    for (const b of preBonuses) this.bank(next, b.xp);

    const { lessonComplete, moduleComplete } = this.applyCompletionBonuses(
      next,
      input,
      bonuses,
    );

    this.commit(next);
    return {
      screenId: input.screenId,
      xpAwarded: next.earnedXp - before,
      bonuses,
      alreadyCompleted: false,
      lessonComplete,
      moduleComplete,
    };
  }

  completeDrill(input: DrillCompletionInput): DrillAwardResult {
    const next = structuredClone(this.state);
    const before = next.earnedXp;
    const rec = next.drills[input.screenId] ?? freshDrill();

    const prevScore = rec.attempts > 0 ? rec.lastScore : null;
    const prevDimensions = rec.attempts > 0 ? rec.lastDimensions : null;

    // First scored attempt: record the starting score once, so best - first
    // measures learning on this drill. Never backfilled for records persisted
    // before this field existed (missing = unknown, not faked).
    if (rec.attempts === 0) rec.firstScore = input.score;

    rec.attempts += 1;
    rec.lastScore = input.score;
    rec.lastDimensions = input.dimensionScores;
    if (input.score > rec.bestScore) {
      rec.bestScore = input.score;
      rec.bestDimensions = input.dimensionScores;
    }

    const bonuses: Bonus[] = [];

    // Base drill XP is banked once, on the first scored attempt (production +
    // judged feedback — XP is not gated on passing; §3 "not gatekeeping").
    if (!rec.completed) {
      rec.completed = true;
      next.screens[input.screenId] = { completed: true, xp: input.baseXp };
      this.bank(next, input.baseXp);
    }
    // Mastery bonus once, when the best score crosses the threshold.
    if (!rec.masteryAwarded && rec.bestScore >= XP.DRILL_MASTERY_THRESHOLD) {
      rec.masteryAwarded = true;
      this.bank(next, XP.DRILL_MASTERY_BONUS);
      bonuses.push({
        kind: "drill-mastery",
        label: "Drill mastery",
        xp: XP.DRILL_MASTERY_BONUS,
      });
    }

    next.drills[input.screenId] = rec;

    const { lessonComplete, moduleComplete } = this.applyCompletionBonuses(
      next,
      input,
      bonuses,
    );

    this.commit(next);
    return {
      screenId: input.screenId,
      xpAwarded: next.earnedXp - before,
      bonuses,
      alreadyCompleted: false,
      lessonComplete,
      moduleComplete,
      bestScore: rec.bestScore,
      attemptScore: input.score,
      prevScore,
      prevDimensions,
      attempts: rec.attempts,
    };
  }
}

let singleton: LocalProgressStore | null = null;

/** The process-/tab-wide store singleton. */
export function localProgressStore(): ProgressStore {
  if (!singleton) singleton = new LocalProgressStore();
  return singleton;
}
