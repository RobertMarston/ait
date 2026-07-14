/**
 * Progression service — the public surface.
 *
 * ── Backend-agnostic by design ────────────────────────────────────────────
 * Everything the app touches goes through the {@link ProgressStore} interface
 * (see `types.ts`), exactly mirroring the auth-seam pattern: callers depend on
 * the interface, never the implementation. Today `getProgressStore()` returns
 * the localStorage-backed {@link localProgressStore}. Nothing else in the app
 * knows that.
 *
 * ── Swapping in Cloudflare D1 (no caller changes) ─────────────────────────
 * When the D1 + Workers backend lands, add a `d1Store.ts` that implements
 * `ProgressStore`:
 *   - On first read, hydrate an in-memory snapshot from D1 (via `src/lib/db`
 *     `getDb()`), keyed by the signed-in user + team from the auth seam.
 *   - Keep serving `getState()` synchronously from that snapshot so React's
 *     `useSyncExternalStore` binding is unchanged; persist each mutation to D1
 *     in the background and `commit()` the new snapshot optimistically.
 *   - `teamXp` becomes a real per-team aggregate; `markActiveToday` a per-user
 *     presence row. The award math (`economy.ts`) and all return shapes stay
 *     identical, so the engines, header, path and team panel keep working
 *     verbatim.
 * Then switch this factory on an env flag (e.g. `MOCK_PROGRESS`), the same way
 * the ai/auth seams gate mock vs real. The interface does not change.
 */

import { localProgressStore } from "./localStore";
import type { ProgressStore } from "./types";

export function getProgressStore(): ProgressStore {
  return localProgressStore();
}

export * from "./types";
export {
  XP,
  levelInfo,
  teamStageInfo,
  TEAM_STAGE_THRESHOLDS,
  TEAM_MAX_STAGE,
  type LevelInfo,
  type TeamStageInfo,
} from "./economy";
export {
  PROGRESS_VERSION,
  SEED_TEAM_XP,
  TEAM_TODAY_BASELINE,
  PRESENCE_SEED_DAYS,
} from "./seed";
export {
  TEAMMATES,
  TEAM_SEED_XP_TOTAL,
  CHECK_IN_DAYS,
  ACTIVE_WINDOW_DAYS,
  GOVERNANCE_LEVEL,
  resolveGovernancePack,
  buildRoster,
  cohortKpis,
  packCompletion,
  type TeammateSeed,
  type PathPackInfo,
  type RosterRow,
  type CohortKpis,
  type PackCompletion,
} from "./seedTeam";
