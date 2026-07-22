import "server-only";
import { getDb } from "@/lib/db";

/**
 * Per-user AI spend budget (gate M2).
 *
 * Before real Anthropic calls go live (MOCK_AI=false), a single authenticated
 * user could otherwise drive unbounded model spend across /api/judge,
 * /api/respond and /api/count-tokens. This module caps each user with a
 * short-window burst limit + a per-day request/token budget, enforced AFTER the
 * route's session check. Identity (`userId`) is ALWAYS the session-derived id —
 * never anything caller-supplied.
 *
 * ── Storage: D1, not KV (deliberate) ────────────────────────────────────────
 * A rate-limit counter must be atomic and strongly consistent, and it takes one
 * write per request. Workers KV is the wrong tool:
 *   - KV is eventually consistent and has no atomic increment, so two concurrent
 *     requests can both read N and write N+1 — the counter under-counts and the
 *     cap is bypassable under load.
 *   - KV free tier allows only 1,000 writes/day per account; per-request counting
 *     would exhaust that near-instantly.
 * D1 (already bound as env.DB) is strongly consistent, a single
 * `INSERT … ON CONFLICT DO UPDATE … RETURNING` is atomic (SQLite serializes
 * writes), and the free tier allows 100k row-writes/day. So we increment-then-
 * read the new value in one statement and decide from it.
 *
 * ── Fail direction (per class) ──────────────────────────────────────────────
 * We increment first and reject if over the cap ("fail-closed" on abuse): a
 * rejected request still consumes its slot, so hammering the endpoint can't be
 * used to slip extra calls through. On an unexpected D1 error the direction is
 * class-specific (no-cost-overrun priority):
 *   - `model` class spends real money → FAIL-CLOSED: deny (429) so a D1 outage
 *     can never become unmetered real Anthropic spend.
 *   - `count` class is cheap (no model call in real mode is a countTokens API
 *     hit) → fail-open: don't break the token visualizer on a transient blip.
 *
 * ── In-memory fallback: mock/dev ONLY (LOW-1) ───────────────────────────────
 * D1 only exists in the Workers runtime. Under `next dev` getDb() throws. The
 * per-process in-memory counter is a weak, per-isolate approximation, so it is
 * permitted ONLY when MOCK_AUTH==='true' (local dev / mocked staging), where the
 * limiter just needs to be functional + testable. In real deployed mode
 * (MOCK_AUTH!=='true') an unavailable D1 must NOT silently degrade to a
 * per-isolate counter: the model class is denied (fail-closed) and the count
 * class is allowed (fail-open), both logged.
 *
 * This is a system/cost-control table keyed by the session user id (like
 * sessions / login_tokens), so it correctly uses the raw getDb() handle and is
 * allowlisted by the tenant-scope lint (it is not tenant feature data).
 */

/** Route cost class. `model` = real Anthropic call; `count` = cheap countTokens. */
export type RouteClass = "model" | "count";

interface Rule {
  /** Counter bucket name (also the D1 `scope` column). */
  scope: string;
  /** Rolling window length in seconds. */
  windowSeconds: number;
  /** Max requests allowed within the window. */
  maxRequests: number;
  /** Optional estimated-token cap within the window. */
  maxTokens?: number;
}

/** Read a positive integer env var, or fall back to a default. */
function intEnv(name: string, fallback: number): number {
  const raw = process.env[name];
  if (!raw) return fallback;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/**
 * Caps per route class, configured via env with sane production defaults.
 * Defaults are generous enough for a real learner session but bound worst-case
 * spend. Tune per pilot via Worker vars/secrets without a redeploy of logic.
 *
 *   AI_BUDGET_MODEL_PER_MIN   burst cap on model calls        (default 15/min)
 *   AI_BUDGET_MODEL_PER_DAY   daily cap on model calls        (default 300/day)
 *   AI_BUDGET_TOKENS_PER_DAY  daily est-token budget (model)  (default 200000)
 *   AI_BUDGET_COUNT_PER_MIN   burst cap on count-tokens       (default 60/min)
 *   AI_BUDGET_COUNT_PER_DAY   daily cap on count-tokens       (default 3000/day)
 */
function rulesFor(cls: RouteClass): Rule[] {
  if (cls === "model") {
    return [
      {
        scope: "model-min",
        windowSeconds: 60,
        maxRequests: intEnv("AI_BUDGET_MODEL_PER_MIN", 15),
      },
      {
        scope: "model-day",
        windowSeconds: 86_400,
        maxRequests: intEnv("AI_BUDGET_MODEL_PER_DAY", 300),
        maxTokens: intEnv("AI_BUDGET_TOKENS_PER_DAY", 200_000),
      },
    ];
  }
  return [
    {
      scope: "count-min",
      windowSeconds: 60,
      maxRequests: intEnv("AI_BUDGET_COUNT_PER_MIN", 60),
    },
    {
      scope: "count-day",
      windowSeconds: 86_400,
      maxRequests: intEnv("AI_BUDGET_COUNT_PER_DAY", 3_000),
    },
  ];
}

export interface BudgetResult {
  ok: boolean;
  /** Seconds until the exceeded window resets (for the Retry-After header). */
  retryAfter?: number;
}

function nowSeconds(): number {
  return Math.floor(Date.now() / 1000);
}

interface Counter {
  count: number;
  tokens: number;
}

/* ── In-memory backend (local `next dev`, no Workers/D1) ─────────────────── */

const memory = new Map<string, Counter>();

function memIncrement(key: string, addTokens: number): Counter {
  const cur = memory.get(key) ?? { count: 0, tokens: 0 };
  const next = { count: cur.count + 1, tokens: cur.tokens + addTokens };
  memory.set(key, next);
  // Bound memory in long-lived dev processes: drop stale buckets occasionally.
  if (memory.size > 5_000) {
    const now = nowSeconds();
    for (const k of memory.keys()) {
      // key = userId:scope:windowStart — prune buckets older than a day.
      const windowStart = Number.parseInt(k.slice(k.lastIndexOf(":") + 1), 10);
      if (Number.isFinite(windowStart) && now - windowStart > 86_400) {
        memory.delete(k);
      }
    }
  }
  return next;
}

/* ── D1 backend (Workers runtime) ───────────────────────────────────────── */

const UPSERT_SQL =
  "INSERT INTO usage_counters (user_id, scope, window_start, request_count, token_estimate) " +
  "VALUES (?1, ?2, ?3, 1, ?4) " +
  "ON CONFLICT(user_id, scope, window_start) DO UPDATE SET " +
  "request_count = request_count + 1, token_estimate = token_estimate + ?4 " +
  "RETURNING request_count, token_estimate";

/**
 * Enforce the per-user budget for one AI request.
 *
 * @param userId         Session-derived user id (NEVER caller-supplied).
 * @param cls            Route cost class.
 * @param tokenEstimate  Pre-flight token estimate to charge against the budget.
 * @returns              `{ ok: true }` to proceed, or `{ ok: false, retryAfter }`.
 */
export async function enforceBudget(
  userId: string,
  cls: RouteClass,
  tokenEstimate = 0,
): Promise<BudgetResult> {
  const rules = rulesFor(cls);
  const now = nowSeconds();
  const charge = Math.max(0, Math.floor(tokenEstimate));
  // model class spends real money → fail closed on any limiter infra failure.
  const failClosed = cls === "model";
  const mockMode = process.env.MOCK_AUTH === "true";

  let db: D1Database | null = null;
  try {
    db = getDb();
  } catch {
    // No Workers runtime (local `next dev`) or no binding — D1 unavailable.
    db = null;
  }

  // D1 unavailable. In-memory is a weak per-isolate counter, permitted ONLY in
  // mock/dev. In real deployed mode, deny the model class rather than degrade.
  if (!db && !mockMode) {
    console.error(
      `[ai/budget] D1 unavailable in real mode (MOCK_AUTH!=='true'); ` +
        `${failClosed ? "denying (fail-closed) model" : "allowing (fail-open) count"} request.`,
    );
    return failClosed ? { ok: false, retryAfter: 30 } : { ok: true };
  }

  let worstRetry: number | undefined;

  for (const rule of rules) {
    const windowStart = Math.floor(now / rule.windowSeconds) * rule.windowSeconds;
    let counter: Counter;

    if (db) {
      try {
        const row = await db
          .prepare(UPSERT_SQL)
          .bind(userId, rule.scope, windowStart, charge)
          .first<{ request_count: number; token_estimate: number }>();
        counter = {
          count: row?.request_count ?? 1,
          tokens: row?.token_estimate ?? charge,
        };
      } catch (err) {
        // Per-rule D1 exception. model class → deny (fail-closed): never allow
        // unmetered real spend on an infra failure. count class → fail-open.
        console.error(
          `[ai/budget] counter write failed; ${failClosed ? "denying model" : "allowing count"}:`,
          err,
        );
        if (failClosed) return { ok: false, retryAfter: 30 };
        continue;
      }
    } else {
      // Reachable only in mock/dev (guarded above): in-memory approximation.
      counter = memIncrement(`${userId}:${rule.scope}:${windowStart}`, charge);
    }

    const overRequests = counter.count > rule.maxRequests;
    const overTokens = rule.maxTokens != null && counter.tokens > rule.maxTokens;
    if (overRequests || overTokens) {
      const retry = windowStart + rule.windowSeconds - now;
      worstRetry = Math.max(worstRetry ?? 0, retry);
    }
  }

  return worstRetry != null
    ? { ok: false, retryAfter: Math.max(1, worstRetry) }
    : { ok: true };
}

/**
 * Rough pre-flight token estimate for a prompt: ~4 chars/token for the input
 * plus a fixed allowance for the model's output. Deliberately an over-estimate
 * so the budget errs toward stricter — this guards spend, it is not billing.
 */
export function estimateTokens(inputText: string, outputAllowance: number): number {
  return Math.ceil(inputText.length / 4) + outputAllowance;
}
