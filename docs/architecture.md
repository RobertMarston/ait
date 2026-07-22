# Scaffold — Architecture

Multi-tenant AI-training SaaS (codename Scaffold / product "ait"). Next.js 16
(App Router, React 19, TS, Tailwind 4) deployed on Cloudflare Workers + D1 via the
OpenNext adapter (`@opennextjs/cloudflare`).

> This document is the reference for the auth model, the deploy/runtime shape, and
> the pre-pilot security gates. Code comments across `src/` point here.

---

## Runtime & deploy

- **App**: Next.js 16, built with Turbopack for local `next dev` / `next build`,
  and with **webpack** for the Cloudflare deploy path (`npm run build:cf`, wired
  via `open-next.config.ts`) — the Workers runtime cannot load Next 16's default
  Turbopack server chunks.
- **Worker entrypoint**: `cloudflare-worker.ts` wraps the OpenNext fetch handler
  and adds a daily **Cron Trigger** (`0 3 * * *`) that purges spent/expired
  `login_tokens`, expired `sessions`, and stale `usage_counters` rows.
- **Bindings** (`wrangler.jsonc`): D1 database `ait-db` as `env.DB`, the assets
  binding, and a self-reference service. D1 is reachable only in the Workers
  runtime (deployed app and `opennextjs-cloudflare preview`) — **not** under
  `next dev`, which stays fully mocked.
- **Staging** (`ait-staging`, `*.workers.dev`) runs as a public browsable demo:
  `MOCK_AUTH=true`, `MOCK_AI=true`, `DEV_MAILBOX=false`. This is the honest,
  zero-real-attack-surface posture until an email provider + Turnstile + a
  rate-limiting rule + a custom domain land.
- **CI / deploy gating**: `.github/workflows/ci.yml` runs `npm ci` + `lint` +
  `lint:security` + `build` on every push/PR (ubuntu, Node 20). Locally, the
  security gates also block a deploy: `predeploy` and `prebuild:cf` run
  `lint && lint:security`, so a tenant-scope or budget-seam violation fails the
  deploy rather than shipping.

### Local dev vs real path

`MOCK_AUTH=true` and `MOCK_AI=true` (the defaults in `.env.local`) make the app
fully usable with no API key and no D1: auth returns a seeded demo user and the
AI seam returns deterministic mocks. The security gates below apply on the
deployed/real path **without** changing the mocked local experience.

---

## Auth (passwordless magic-link)

Session model and token lifecycle live in `src/lib/auth/` (`index.ts` is the
backend-agnostic seam; `magic-link.ts` is the D1 implementation).

1. **Request** (`POST /api/auth/request-link { email }`): look up the user; if
   they exist and no recent token was minted (per-email cooldown), mint a
   one-time token, store only its **SHA-256 hash** + a **15-min expiry** in
   `login_tokens`, and bind a login-CSRF **state nonce** (its own SHA-256 hash is
   stored; the raw nonce is set in the httpOnly `scaffold_login_state` cookie).
   The response is always generic and carries uniform headers (no account
   enumeration by body, header, or best-effort latency).
2. **Verify** (`/auth/verify`): the emailed link carries the token in the URL
   **fragment**; a minimal client page reads it and POSTs it to the callback
   (see gate M1-full below).
3. **Callback** (`POST /api/auth/callback { token }`): verify hash + expiry +
   unused + matching state nonce, mark the token used **atomically** (single-use),
   create a 30-day `sessions` row, and set the httpOnly `scaffold_session`
   cookie.

Only token/state **hashes** are persisted, so a DB leak never yields a usable
link. The dev mailbox (`DEV_MAILBOX=true`) surfaces the raw link in the JSON
response for local testing and is **structurally forced off** whenever
`MOCK_AUTH !== 'true'` (coupling guard C1), so a config slip can't leak a token.

## Data / tenancy — `src/lib/db` IS the row-level security

D1 has no RLS. `src/lib/db/index.ts` is the isolation layer: all tenant-scoped
access goes through `forUser(session)` / `forTenant(session)`, which inject the
`user_id` / `tenant_id` taken from the verified session — never from request
params, headers, or body. The raw `getDb()` handle is reserved for the
auth/system layer (queries that run before a session exists). This doctrine is
enforced in CI by the tenant-scope lint (gate below).

---

## Security — before client pilot

Tracked pre-pilot gates from the security review. Three pure-code gates are now
implemented; the remaining two need external accounts/DNS.

### Implemented

#### M1-full — magic-link token never enters a URL

**Problem**: the token used to ride in the callback URL
(`/api/auth/callback?token=…`), so it could land in Workers request logs, browser
history, and `Referer` headers.

**Design**: the emailed link is now `/auth/verify#token=<token>` — the token is in
the URL **fragment**, which browsers never send to the server (kept out of Worker
logs), never place in a `Referer`, and which the verify page scrubs from history
(`replaceState`) on load. The client page then POSTs the token in the **JSON body**
to `POST /api/auth/callback`; there is **no GET handler** any more, so a token can
never appear in a query string. `/auth/verify` also sends a `no-referrer` referrer
policy and is protected from framing (see anti-framing below).

**Protections preserved**: SHA-256-hashed single-use tokens, 15-min expiry, the
`scaffold_login_state` nonce match, atomic single-use consume, and the session
cookie flags (httpOnly, secure, sameSite=lax) are all unchanged. CSRF /
session-fixation still holds: the auto-POST is same-origin so the state-nonce
cookie rides along, the callback requires the token's bound state to match, and
the callback additionally requires positive same-origin proof — a matching
`Origin`, or `Sec-Fetch-Site: same-origin` when `Origin` is absent — **failing
closed** on neither (defense-in-depth; LOW-2). The dev mailbox returns the new
fragment link so local testing is unchanged.

#### M2 — per-user AI spend budget

**Problem**: before `MOCK_AI=false`, one authenticated user could drive unbounded
Anthropic spend across `/api/judge`, `/api/respond`, `/api/count-tokens`.

**Design** (`src/lib/ai/budget.ts`): after the existing session check, each route
calls `enforceBudget(session.user.id, class, tokenEstimate)`. Identity is always
the **session-derived** `userId`, never caller-supplied. Two windows per class:

- **model** class (judge + respond): burst `AI_BUDGET_MODEL_PER_MIN` (default 15/min)
  and daily `AI_BUDGET_MODEL_PER_DAY` (default 300/day) + estimated-token budget
  `AI_BUDGET_TOKENS_PER_DAY` (default 200 000/day).
- **count** class (count-tokens, cheap): higher caps `AI_BUDGET_COUNT_PER_MIN`
  (default 60/min) and `AI_BUDGET_COUNT_PER_DAY` (default 3 000/day) — still capped.

Over budget → **HTTP 429** with a generic message + `Retry-After` (seconds until
the window resets), before any model call. All caps are env-configurable.

**Real AI requires real auth (structural coupling; HIGH-1).** Under `MOCK_AUTH=true`
every visitor shares the anonymous `user-demo` session and its single budget
bucket, so running the real model would be anonymous real spend + a trivial DoS of
the shared cap. The AI seam therefore forces mock whenever auth is mocked:
`isMockAi()` returns true if `MOCK_AI==='true'` **or** `MOCK_AUTH==='true'`, and
`client()` throws if `MOCK_AUTH==='true'`. Real AI runs only when **`MOCK_AI=false`
AND `MOCK_AUTH=false` together** — a `MOCK_AI=false`-alone config slip is a no-op,
not an exposure (mirrors the DEV_MAILBOX↔MOCK_AUTH guard).

**Storage — D1, not KV**: a rate-limit counter must be atomic and strongly
consistent and takes one write per request. Workers KV is eventually consistent
with no atomic increment (concurrent requests undercount → cap bypass) and its
free tier allows only 1 000 writes/day. D1 (already bound) is strongly consistent,
a single `INSERT … ON CONFLICT DO UPDATE … RETURNING` is atomic (SQLite serializes
writes), and the free tier allows 100k writes/day. The `usage_counters` table is
keyed by `(user_id, scope, window_start)`.

**Fail direction (per class; no-cost-overrun priority)**: the limiter increments
first and rejects over-cap (fail-closed on abuse — a rejected request still
consumes its slot). On a D1 infra failure the direction is class-specific: the
**model** class (real money) **fails closed** — deny (429) rather than allow
unmetered spend; the **count** class fails open (cheap) so the token visualizer
isn't broken by a transient blip. The per-process **in-memory** fallback is a weak
per-isolate counter and is permitted **only** when `MOCK_AUTH==='true'`
(local dev / mocked staging); in real deployed mode an unavailable D1 denies the
model class and allows the count class (LOW-1), never silently degrading.

#### Tenant-scope lint

**Problem**: when feature queries land, every tenant-scoped SELECT/UPDATE/DELETE
must filter on the session-derived id via `forUser`/`forTenant` — D1 has no RLS.

**Design**: a custom ESLint rule (`scaffold/no-unscoped-db` in `eslint.config.mjs`)
fails the build if any file outside the allowlisted system layer
(`src/lib/db/**`, `src/lib/auth/**`, `src/lib/ai/budget.ts`) imports or calls
`getDb` or `getCloudflareContext`. That forces feature code to obtain its DB
handle through the scoped accessors (which inject `user_id` / `tenant_id`), so a
tenant-scoped query cannot be built without a session. A dependency-free backstop
(`npm run lint:security` → `scripts/check-scoped-db.mjs`) enforces the same rule
for CI even without the full ESLint toolchain. Both are verified to fail on a
planted violation, and both now gate the deploy (`predeploy` / `prebuild:cf`) and
run in GitHub Actions CI.

#### Anti-framing (clickjacking) — LOW-3

`next.config.ts` sends `Content-Security-Policy: frame-ancestors 'none'` and
`X-Frame-Options: DENY` app-wide, alongside the existing `X-Robots-Tag`. This in
particular protects `/auth/verify`, which auto-POSTs the magic-link token on
mount and must never execute inside a foreign frame.

### Remaining (need external accounts / DNS)

- **Turnstile + Cloudflare rate-limiting rule** in front of `/api/auth/request-link`
  and the AI routes (bot/abuse control at the edge, complementing the per-user
  budget and per-email cooldown).
- **Custom domain** (replace `*.workers.dev`; enables real cookie `Domain` scoping
  and drops the staging `noindex` posture).
