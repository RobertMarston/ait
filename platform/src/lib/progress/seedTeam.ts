import { SEED_TEAM_XP } from "./seed";
import type { ProgressState } from "./types";

/**
 * Demo seed — the manager view's cohort roster.
 *
 * ── Why this module exists ────────────────────────────────────────────────
 * The progression store (`localStore.ts`) is a *single-learner* model: it tracks
 * the person at this browser plus one aggregate `teamXp`. It has no notion of who
 * the other teammates are — in production that lives in Cloudflare D1, keyed by
 * the team from the auth seam. For a believable manager demo we need a cohort, so
 * this module ships a fixed, fictional roster of teammates.
 *
 * ── Consistency contract (important) ──────────────────────────────────────
 * The seeded teammates' contributions sum to exactly {@link SEED_TEAM_XP} (2700),
 * the same baseline the store seeds into `teamXp`. The live learner is folded in
 * as the "You" row carrying their *real* progression numbers, so:
 *
 *     sum(teammate XP) + your live earnedXp  ===  store.teamXp
 *
 * i.e. the roster you see and the team-build echo above it are always telling the
 * same story. (Verified by `TEAM_SEED_XP_TOTAL` below.)
 *
 * ── Deterministic ─────────────────────────────────────────────────────────
 * Every value is a fixed literal — no `Math.random`, no `Date.now` at module
 * scope — so the demo renders identically on every load and every machine.
 *
 * ── Swapping in Cloudflare D1 (no caller changes) ─────────────────────────
 * Same seam note the store carries: when the D1 backend lands, `buildRoster`
 * becomes a read over the team's per-user progression rows (presence, per-pack
 * XP, best PQS) selected by the signed-in manager's team id. The row shape
 * ({@link RosterRow}) and everything downstream — KPIs, per-pack bars, the table —
 * stay identical; only the source of the teammate rows changes.
 */

/* --------------------------------------------------------------- seed data --- */

/** One fictional teammate. `packXp` is keyed by content-pack id. */
export interface TeammateSeed {
  id: string;
  /** Display name (initial + surname, matching the spec's roster voice). */
  name: string;
  /** Primary track label, for the roster "Track" column. */
  track: string;
  /** Earned XP per path pack (keyed by pack id). Absent pack ⇒ 0. */
  packXp: Record<string, number>;
  /** Best Prompt Quality Score to date (drill high-water mark), 0–100. */
  bestPqs: number;
  /**
   * Average FIRST-attempt drill score, 0–100 — always ≤ bestPqs. Pairs with
   * bestPqs to seed the "Improvement" KPI (avg PQS gain, first try → best),
   * mirroring the live `DrillRecord.firstScore` field.
   */
  firstPqs: number;
  /** Finished every screen of the governance pack? */
  govComplete: boolean;
  /**
   * Go/no-go record within the governance pack: how many of its quizzes this
   * member has attempted, and how many were correct on the first try. `null` =
   * hasn't touched the governance quizzes yet (unknown — excluded from the
   * accuracy average, never counted as zero).
   */
  govQuiz: { firstTryCorrect: number; attempted: number } | null;
  /** Presence tally (non-punitive — days shown up, never a shamed zero). */
  presentDays: number;
  /** Whole days since last active. 0 = today, 1 = yesterday. */
  lastActiveDaysAgo: number;
  /** Screens/activities completed all-time. */
  screensComplete: number;
  /** Screens/activities completed in the current week window. */
  screensThisWeek: number;
}

/**
 * The seeded cohort. Six teammates whose XP sums to {@link SEED_TEAM_XP} so the
 * roster reconciles with the store's `teamXp` baseline (see contract above).
 * Deliberately mid-program and varied — one quiet learner (Priya) surfaces the
 * gentle, non-punitive "worth a check-in" flag without any red/shame.
 */
export const TEAMMATES: readonly TeammateSeed[] = [
  {
    id: "tm-okafor",
    name: "A. Okafor",
    track: "Prompting",
    packXp: { "core-101": 400, "core-201": 250 },
    bestPqs: 81,
    firstPqs: 66,
    govComplete: false,
    govQuiz: null,
    presentDays: 6,
    lastActiveDaysAgo: 0,
    screensComplete: 41,
    screensThisWeek: 9,
  },
  {
    id: "tm-chen",
    name: "L. Chen",
    track: "Foundations",
    // Chen has finished Foundations outright (core-101's full 450) and is
    // just starting Prompting.
    packXp: { "core-101": 450, "core-201": 40 },
    bestPqs: 69,
    firstPqs: 61,
    govComplete: false,
    govQuiz: null,
    presentDays: 7,
    lastActiveDaysAgo: 2,
    screensComplete: 32,
    screensThisWeek: 6,
  },
  {
    id: "tm-ferreira",
    name: "M. Ferreira",
    track: "Prompting",
    packXp: { "core-101": 250, "core-201": 150 },
    bestPqs: 76,
    firstPqs: 62,
    govComplete: false,
    govQuiz: null,
    presentDays: 4,
    lastActiveDaysAgo: 0,
    screensComplete: 25,
    screensThisWeek: 7,
  },
  {
    id: "tm-nwosu",
    name: "S. Nwosu",
    track: "Governance",
    // Nwosu has finished the whole governance pack — core-301's full 510
    // screen XP across its 30 screens — the cohort's first go/no-go-ready
    // member (and its top contributor, fittingly for the governance lead).
    packXp: { "core-101": 150, "core-201": 40, "core-301": 510 },
    bestPqs: 71,
    firstPqs: 60,
    govComplete: true,
    // All 12 of core-301's go/no-go quizzes, 10 correct on the first try.
    govQuiz: { firstTryCorrect: 10, attempted: 12 },
    presentDays: 5,
    lastActiveDaysAgo: 1,
    screensComplete: 42,
    screensThisWeek: 6,
  },
  {
    id: "tm-priya",
    name: "D. Priya",
    track: "Foundations",
    packXp: { "core-101": 90, "core-201": 20 },
    bestPqs: 58,
    firstPqs: 52,
    govComplete: false,
    govQuiz: null,
    presentDays: 1,
    lastActiveDaysAgo: 9,
    screensComplete: 7,
    screensThisWeek: 0,
  },
  {
    id: "tm-halvorsen",
    name: "J. Halvorsen",
    track: "Governance",
    packXp: { "core-101": 200, "core-201": 60, "core-301": 90 },
    bestPqs: 74,
    firstPqs: 63,
    govComplete: false,
    // Early in core-301: 5 of its 12 go/no-go quizzes attempted so far.
    govQuiz: { firstTryCorrect: 4, attempted: 5 },
    presentDays: 3,
    lastActiveDaysAgo: 0,
    screensComplete: 21,
    screensThisWeek: 8,
  },
] as const;

/** Days-inactive at/after which a member gets the gentle "worth a check-in" cue. */
export const CHECK_IN_DAYS = 5;

/** Total seeded teammate XP — must equal SEED_TEAM_XP for the roster to reconcile. */
export const TEAM_SEED_XP_TOTAL = TEAMMATES.reduce(
  (sum, m) => sum + Object.values(m.packXp).reduce((a, b) => a + b, 0),
  0,
);

// Fail loudly at import if the seed ever drifts out of sync with the store
// baseline — keeps the "roster + build echo tell one story" contract honest.
if (TEAM_SEED_XP_TOTAL !== SEED_TEAM_XP) {
  throw new Error(
    `seedTeam: teammate XP sums to ${TEAM_SEED_XP_TOTAL}, expected SEED_TEAM_XP (${SEED_TEAM_XP}). ` +
      `The roster would no longer reconcile with the team-build total.`,
  );
}

/* ------------------------------------------------------- derived read-model --- */

/** The path packs the manager view reports on (serializable, from the registry). */
export interface PathPackInfo {
  id: string;
  title: string;
  track: string;
  /** Manifest level, stringified (e.g. "101", "301") — used to resolve roles. */
  level: string;
  xpTotal: number;
  /** All screen ids in the pack — used to derive the live learner's per-pack XP. */
  screenIds: string[];
  /** Quiz screen ids only — used for go/no-go first-try accuracy. */
  quizIds: string[];
}

/** The manifest level that marks the governance pack on the path. */
export const GOVERNANCE_LEVEL = "301";

/**
 * Resolve the governance pack dynamically by level rather than by id: today it
 * is `core-301` (which retired the earlier `governance-mini`); if the pack is
 * ever swapped again at level 301, this keeps resolving with no change here.
 */
export function resolveGovernancePack(
  packs: PathPackInfo[],
): PathPackInfo | null {
  return packs.find((p) => p.level === GOVERNANCE_LEVEL) ?? null;
}

/** A fully-derived roster row (teammate or the live "You"), ready to render. */
export interface RosterRow {
  id: string;
  name: string;
  /** True for the live learner's row (rendered with their real numbers). */
  isYou: boolean;
  track: string;
  packXp: Record<string, number>;
  totalXp: number;
  /** % across all path packs combined (0–100). */
  overallPct: number;
  bestPqs: number | null;
  /**
   * Average PQS gain, first drill attempt → best (learning, not activity).
   * `null` = unknown (no scored drills, or first-attempt data not recorded) —
   * excluded from the team average, never faked.
   */
  pqsGain: number | null;
  /** Completed the governance pack? */
  govComplete: boolean;
  /** Governance go/no-go quizzes: correct-on-first-try / attempted. */
  govQuiz: { firstTryCorrect: number; attempted: number } | null;
  presentDays: number;
  lastActiveDaysAgo: number;
  screensComplete: number;
  screensThisWeek: number;
  /** Quiet, non-punitive "worth a check-in" flag (inactivity only). */
  flagged: boolean;
}

function sumValues(rec: Record<string, number>): number {
  return Object.values(rec).reduce((a, b) => a + b, 0);
}

/** Total XP available across every path pack (the roster progress denominator). */
function pathXpTotal(packs: PathPackInfo[]): number {
  return packs.reduce((a, p) => a + p.xpTotal, 0);
}

function toRow(
  base: Omit<RosterRow, "totalXp" | "overallPct" | "flagged">,
  packs: PathPackInfo[],
): RosterRow {
  const totalXp = sumValues(base.packXp);
  const denom = pathXpTotal(packs) || 1;
  return {
    ...base,
    totalXp,
    overallPct: Math.min(100, (totalXp / denom) * 100),
    flagged: base.lastActiveDaysAgo >= CHECK_IN_DAYS,
  };
}

/**
 * Derive the live learner's row from real progression state. Per-pack XP is the
 * sum of banked base XP for that pack's completed screens; `totalXp` uses the
 * true `earnedXp` (which also includes lesson/module bonuses), so the "You"
 * contribution reconciles exactly with `teamXp = SEED_TEAM_XP + earnedXp`.
 */
function youRow(
  state: ProgressState,
  packs: PathPackInfo[],
  youName: string,
): RosterRow {
  const packXp: Record<string, number> = {};
  let screensComplete = 0;
  for (const p of packs) {
    let xp = 0;
    for (const id of p.screenIds) {
      const rec = state.screens[id];
      if (rec?.completed) {
        xp += rec.xp;
        screensComplete += 1;
      }
    }
    packXp[p.id] = xp;
  }

  const bestPqs = Object.values(state.drills).reduce(
    (best, d) => Math.max(best, d.bestScore),
    0,
  );

  // Improvement: average (best − first) across drills whose first-attempt score
  // was recorded. Records persisted before `firstScore` existed are unknown and
  // simply excluded — never faked.
  const gains = Object.values(state.drills)
    .filter((d) => d.attempts > 0 && typeof d.firstScore === "number")
    .map((d) => d.bestScore - (d.firstScore as number));
  const pqsGain = gains.length
    ? gains.reduce((a, b) => a + b, 0) / gains.length
    : null;

  // Governance readiness: pack completion + go/no-go first-try record, resolved
  // dynamically (by level 301), from live per-quiz first-try data when present.
  const gov = resolveGovernancePack(packs);
  const govComplete =
    gov != null &&
    gov.screenIds.length > 0 &&
    gov.screenIds.every((id) => state.screens[id]?.completed);
  let govQuiz: RosterRow["govQuiz"] = null;
  if (gov) {
    const firstTry = state.quizFirstTry ?? {};
    const attemptedIds = gov.quizIds.filter((id) => id in firstTry);
    if (attemptedIds.length > 0) {
      govQuiz = {
        firstTryCorrect: attemptedIds.filter((id) => firstTry[id]).length,
        attempted: attemptedIds.length,
      };
    }
  }

  const denom = pathXpTotal(packs) || 1;
  return {
    id: "you",
    name: youName,
    isYou: true,
    track: "Foundations",
    packXp,
    // True personal total (base + bonuses) — reconciles with teamXp.
    totalXp: state.earnedXp,
    overallPct: Math.min(100, (state.earnedXp / denom) * 100),
    bestPqs: bestPqs > 0 ? bestPqs : null,
    pqsGain,
    govComplete,
    govQuiz,
    presentDays: state.streak.activeDays,
    lastActiveDaysAgo: 0, // present today (ProgressProvider marks presence on mount)
    screensComplete,
    screensThisWeek: screensComplete, // no weekly window in the demo store
    flagged: false,
  };
}

/**
 * Build the full cohort roster: the seeded teammates plus the live "You" row.
 * Pure and deterministic given the same `state`. This is the single read-model
 * the manager view consumes — a D1 implementation would return the same shape.
 */
export function buildRoster(
  state: ProgressState,
  packs: PathPackInfo[],
  youName: string,
): RosterRow[] {
  const mates = TEAMMATES.map((m) =>
    toRow(
      {
        id: m.id,
        name: m.name,
        isYou: false,
        track: m.track,
        packXp: m.packXp,
        bestPqs: m.bestPqs,
        pqsGain: m.bestPqs - m.firstPqs,
        govComplete: m.govComplete,
        govQuiz: m.govQuiz,
        presentDays: m.presentDays,
        lastActiveDaysAgo: m.lastActiveDaysAgo,
        screensComplete: m.screensComplete,
        screensThisWeek: m.screensThisWeek,
      },
      packs,
    ),
  );
  return [youRow(state, packs, youName), ...mates];
}

/* ------------------------------------------------------------------ KPIs ------ */

/** Aggregate cohort KPIs derived from the roster. */
export interface CohortKpis {
  memberCount: number;
  activeCount: number;
  presentPct: number;
  screensDone: number;
  screensThisWeek: number;
  avgPqs: number;
  /**
   * Improvement: team-average PQS gain from FIRST drill attempt to best —
   * learning, not activity. Averaged over members with known first/best pairs;
   * `null` only if nobody has one (unknowns are excluded, never zeroed).
   */
  improvementDelta: number | null;
  /** Members who have completed the governance pack. */
  govCompleteCount: number;
  /** % of the team that completed the governance pack (0–100). */
  govCompletePct: number;
  /**
   * Team accuracy on the governance pack's go/no-go quizzes: pooled
   * correct-on-first-try over attempted, across members with any attempts.
   * `null` = no one has attempted them yet.
   */
  govAccuracyPct: number | null;
}

/** Active-within-N-days window for the "present" KPI. */
export const ACTIVE_WINDOW_DAYS = 7;

export function cohortKpis(rows: RosterRow[]): CohortKpis {
  const memberCount = rows.length;
  const activeCount = rows.filter(
    (r) => r.lastActiveDaysAgo <= ACTIVE_WINDOW_DAYS,
  ).length;
  const screensDone = rows.reduce((a, r) => a + r.screensComplete, 0);
  const screensThisWeek = rows.reduce((a, r) => a + r.screensThisWeek, 0);
  const scored = rows.filter((r) => r.bestPqs != null);
  const avgPqs = scored.length
    ? Math.round(
        scored.reduce((a, r) => a + (r.bestPqs as number), 0) / scored.length,
      )
    : 0;

  // Improvement — average over members whose first→best gain is known.
  const gains = rows
    .map((r) => r.pqsGain)
    .filter((g): g is number => g != null);
  const improvementDelta = gains.length
    ? Math.round(gains.reduce((a, b) => a + b, 0) / gains.length)
    : null;

  // Governance readiness — completion share + pooled go/no-go first-try accuracy.
  const govCompleteCount = rows.filter((r) => r.govComplete).length;
  const attempted = rows.reduce((a, r) => a + (r.govQuiz?.attempted ?? 0), 0);
  const correct = rows.reduce(
    (a, r) => a + (r.govQuiz?.firstTryCorrect ?? 0),
    0,
  );
  const govAccuracyPct =
    attempted > 0 ? Math.round((correct / attempted) * 100) : null;

  return {
    memberCount,
    activeCount,
    presentPct: memberCount ? Math.round((activeCount / memberCount) * 100) : 0,
    screensDone,
    screensThisWeek,
    avgPqs,
    improvementDelta,
    govCompleteCount,
    govCompletePct: memberCount
      ? Math.round((govCompleteCount / memberCount) * 100)
      : 0,
    govAccuracyPct,
  };
}

/* ---------------------------------------------------- per-pack completion ----- */

export interface PackCompletion {
  id: string;
  title: string;
  /** Team completion 0–100 = total earned XP / (pack total × members). */
  pct: number;
}

/**
 * Per-pack team completion: for each path pack, the cohort's collective earned XP
 * as a share of the pack's XP across all members. Reads as "the team is X% of the
 * way through Foundations, collectively."
 */
export function packCompletion(
  rows: RosterRow[],
  packs: PathPackInfo[],
): PackCompletion[] {
  const members = rows.length || 1;
  return packs.map((p) => {
    const earned = rows.reduce((a, r) => a + (r.packXp[p.id] ?? 0), 0);
    const possible = p.xpTotal * members || 1;
    return {
      id: p.id,
      title: p.title,
      pct: Math.min(100, (earned / possible) * 100),
    };
  });
}
