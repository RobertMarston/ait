# Scaffold — Architecture

This document describes the technical scaffold of Scaffold: the repository
layout, the service seams and their interfaces, how the mock modes work, how to
run the app, and how to switch on the real APIs.

## Repository layout

```
C:\ait
├── README.md            One-paragraph overview of Scaffold.
├── .gitignore           Ignores node_modules, .next, .env* (keeps .env.example).
├── docs/                Specs and design docs (this file lives here).
└── platform/            The Next.js application.
    ├── src/
    │   ├── app/         Routes (App Router). page.tsx is the placeholder home.
    │   ├── components/  Shared UI components (created as needed).
    │   ├── engines/     Exercise engine components. See engines/README.md.
    │   ├── content/     Content packs as JSON (sample-101.json).
    │   └── lib/
    │       ├── ai/      AI service seam (chat / judge / countTokens).
    │       ├── auth/    Auth service seam (getSession / signIn / signOut).
    │       ├── content/ Content-pack zod schema + loadPack().
    │       └── db/      Cloudflare D1 access seam (stub).
    ├── db/schema.sql    Cloudflare D1 schema (placeholder).
    ├── wrangler.jsonc   Cloudflare Workers config + D1 binding.
    ├── .env.example     Documented environment variables (committed).
    └── .env.local       Local dev defaults (MOCK_AI / MOCK_AUTH = true).
```

Stack: Next.js 16 (App Router, Turbopack, TypeScript, Tailwind CSS, ESLint,
`src/` directory), React 19. Production dependencies: `@anthropic-ai/sdk`,
`zod`, `framer-motion`, `recharts`, `server-only`.

> **Backend note.** The original plan named Supabase for data + auth. Per the
> team's preference (existing Cloudflare account, D1, and Workers), the backend
> target is **Cloudflare D1 + Workers** instead. The Supabase packages were not
> installed. This only affects the *real* implementations behind the auth and db
> seams; the seam interfaces are unchanged, so nothing downstream is coupled to
> the choice.

## Service seams

Everything that talks to an external system is hidden behind a small,
backend-agnostic interface so the rest of the app never depends on the
implementation. Each seam has a mock mode (on by default) and a real mode.

### 1. AI — `src/lib/ai/index.ts` (server-side only)

```ts
chat(messages: ChatMessage[], opts?: ChatOptions): Promise<string>
judge(prompt: string, rubric: RubricDimension[]): Promise<JudgeResult>
countTokens(text: string): Promise<number>

interface JudgeResult {
  score: number;                         // 0-100 overall
  dimensionScores: Record<string, number>;
  feedback: string;
}
```

- `chat` — converse with Claude (tutor/hints). Real model: `claude-sonnet-5`.
- `judge` — score a learner's prompt against a rubric and return an aggregate
  score, per-dimension scores, and feedback. Real model: `claude-haiku-4-5-20251001`.
- `countTokens` — token count for the token-visualizer engine, via the
  Anthropic count-tokens API. Real model: `claude-haiku-4-5-20251001`.

Guarded with `import "server-only"` so it can never be pulled into a client
bundle (it holds the API key).

### 2. Auth — `src/lib/auth/index.ts` (server-side only)

```ts
getSession(): Promise<Session | null>
signIn(): Promise<Session>
signOut(): Promise<void>

interface User { id: string; name: string; teamId: string; tenantId: string }
interface Session { user: User }
```

The interface is deliberately backend-agnostic. The real implementation is a
**Cloudflare D1-backed session store fronted by passwordless magic-link
sign-in**, active whenever `MOCK_AUTH=false`. It is fully built and round-trip
tested, but **staging currently runs `MOCK_AUTH=true`** (public mocked demo — see
the security note in the deployment section); the real-auth path is exercised in
code and by tests, not on the public URL yet. Because the interface did not
change, swapping in the D1 implementation touched no callers.

**Magic-link flow** (`src/lib/auth/magic-link.ts` + the `/api/auth/*` routes):

1. `POST /api/auth/request-link {email}` — looks up the user by email. It runs
   the **same DB work and returns the same body AND the same headers** (a state
   cookie is set unconditionally) whether or not the email exists, and does
   uniform crypto work on the miss path (`equalizeTokenWork`), so there is no
   account enumeration by body, header, or (best-effort) latency. A known user
   not in cooldown → mints a one-time token, stores only its **SHA-256 hash**
   with a 15-min expiry in `login_tokens`, and "sends" the link. A per-email
   60-second cooldown caps token writes.
2. `GET /api/auth/callback?token=` — verifies the token hash + expiry + unused
   **and the `scaffold_login_state` cookie** (login-CSRF / session-fixation
   defense — see below), marks the token used atomically (single-use), creates a
   30-day `sessions` row, sets the `scaffold_session` cookie (**httpOnly, Secure,
   SameSite=Lax**), clears the one-time state cookie, and redirects home. Any
   failure → `/login?error=invalid`, no session cookie.
3. `getSession()` reads the cookie → D1 session lookup → hydrates the user.
   `signOut()` deletes the session row (server-side invalidation) + the cookie
   via `POST /api/auth/signout`.

Session ids are `crypto.randomUUID()`; tokens are 32 bytes of
`crypto.getRandomValues` — never `Math.random`.

**Login-CSRF / session-fixation (state cookie).** `request-link` sets a random
`scaffold_login_state` cookie (httpOnly, Secure, SameSite=Lax, 15-min) and stores
its SHA-256 hash with the token. `callback` requires the cookie to match the
stored hash before creating any session — so an attacker's pre-generated link
can't log a victim's browser into the attacker's account. Tradeoff: sign-in is
same-browser (a cross-device magic link would fail the state check); revisit when
a real email provider lands.

**Dev mailbox (send seam) — token-leak guard.** No email provider is wired yet.
The dev mailbox may return the raw magic link in the `request-link` JSON **only
when `MOCK_AUTH === 'true'` AND `DEV_MAILBOX === 'true'`**. In real-auth mode
(`MOCK_AUTH !== 'true'`) it is **structurally forced OFF** regardless of
`DEV_MAILBOX` (`devMailboxEnabled()` in the route), so a config-var slip can never
surface a login token to an anonymous caller. The token/link is **never logged**
(only a redacted "minted for <email>" line). Replacing the dev mailbox with a real
provider is a one-function swap: the `sendMagicLink()` body in
`src/app/api/auth/request-link/route.ts` (drop in Resend/Postmark), set
`DEV_MAILBOX=false`, add the provider key as a Worker secret. Required before any
real client use.

**Error hygiene.** `request-link` and the AI routes return a **static** generic
error to clients (`{error:"Request failed."}`) and log `err.message` server-side
only — no internal detail leaks to callers.

### 3. Content — `src/lib/content/schema.ts`

A zod schema for content packs plus `loadPack(json): ContentPack`, which
validates untrusted JSON and **fails loudly** (throws an aggregated,
path-annotated error) on any problem. A pack is `{ manifest, lessons[] }`:

- `manifest` — `{ id, title, level (101|201|301|401|'addon'), description,
  prerequisites: string[], xpTotal }`.
- each lesson has `screens[]`, where a screen is a discriminated union on
  `kind`, each carrying its own `xp`:
  - `lesson` — `{ body }` (markdown)
  - `quiz` — `{ question, choices[], correctIndex, explanation }`
  - `prompt-drill` — `{ scenario, instructions, rubric: {dimension,
    description, weight}[], exampleGoodPrompt }`
  - `token-visualizer` — `{ initialText, teachingPoints[] }`

A minimal valid pack lives at `src/content/sample-101.json` and is loaded on the
home page to prove the pipeline round-trips through `loadPack`.

### (supporting) DB — `src/lib/db/index.ts`

Single access point for the Cloudflare D1 binding (`env.DB`), reached in the
Workers runtime via `getCloudflareContext().env.DB` (OpenNext adapter). The
binding only exists on the deployed app / `npm run preview` — **not** under
`next dev`, where `getDb()` throws a helpful error. Local dev stays mocked and
never touches D1.

**Tenant isolation doctrine — this layer IS the row-level security.** D1 is
SQLite; there is no native RLS. So all tenant-scoped access derives identity
from the *verified session*, never from request params/headers/body. Feature
code goes through the scoped accessors `forUser(session)` / `forTenant(session)`,
which inject the `user_id` / `tenant_id` taken from the session. The raw
`getDb()` handle is reserved for the auth/system layer, whose queries run before
a session exists (login by email, token + session creation).

## How mock modes work

Two environment flags drive the seams; both default to `true` in `.env.local`:

- `MOCK_AI=true` — every AI function returns deterministic, realistic mock data.
  `judge` derives plausible rubric scores from cheap heuristics (prompt length,
  structure, specificity signals) with a stable per-dimension nudge, so scores
  vary sensibly by input and the demo feels alive. `countTokens` uses a
  ~4-chars-per-token approximation. No API key or network call is made.
- `MOCK_AUTH=true` — `getSession`/`signIn` return a seeded demo user
  (`{ id: 'user-demo', name: 'Demo Learner', teamId: 'team-demo',
  tenantId: 'tenant-demo' }`) and set a cookie, so the app is usable with no
  real sign-in.

With both flags on, the app runs end to end with zero external configuration.

## How to run

From `platform/`:

```
npm install        # first time only
npm run dev        # dev server at http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
```

`.env.local` ships with `MOCK_AI=true` and `MOCK_AUTH=true`, so `npm run dev`
serves the placeholder home page (which validates and lists the sample pack)
out of the box.

## Switching on the real API key

To use the real Anthropic API instead of mock AI, edit `platform/.env.local`:

```
MOCK_AI=false
ANTHROPIC_API_KEY=sk-ant-...
```

Restart the dev server. `chat`/`judge`/`countTokens` will then call Claude
(`claude-sonnet-5` for chat, `claude-haiku-4-5-20251001` for judging and token
counting). Leave `MOCK_AI=true` (or unset the key) to stay fully mocked.

For **local** dev keep `MOCK_AUTH=true`: real auth needs the D1 binding, which
only exists in the Workers runtime. The real magic-link path needs no
`AUTH_SESSION_SECRET` (tokens and sessions are random ids stored server-side in
D1, not signed cookies). Staging currently runs `MOCK_AUTH=true` as well — see
the security posture note below.

## Cloudflare deployment (staging — live)

The app is deployed to Cloudflare Workers via the OpenNext adapter
(`@opennextjs/cloudflare`), which exposes the D1 binding to the server runtime
(wired up via `src/lib/db`).

- **Staging URL**: https://ait-staging.iamrobmarston.workers.dev (workers.dev
  only — no custom domain; `$0`-class: D1 + Workers free tiers, no paid bindings).
- **D1 database**: `ait-db`, id `2df829a8-f1df-4165-934d-70ece9908d5b`
  (binding `DB`). Schema in `db/schema.sql`.
- **Deployed vars**: `MOCK_AI=true`, `MOCK_AUTH=true`, `DEV_MAILBOX=false`.

**Staging security posture (2026-07-17).** Staging runs as a **public browsable
demo with a mocked session and zero real-auth attack surface** (`MOCK_AUTH=true`,
`DEV_MAILBOX=false`). This is the honest posture until the pre-pilot hardening
below lands. The real magic-link auth stays in the codebase (round-trip tested),
it is simply not the live path on the public URL. `DEV_MAILBOX=false` plus the
structural `MOCK_AUTH`-coupling guard means the raw login token can never be
surfaced to a caller on staging.

**Cron cleanup.** A daily Cron Trigger (`0 3 * * *`, free) runs the `scheduled`
handler in `cloudflare-worker.ts`, which deletes spent/expired `login_tokens` and
expired `sessions` so the auth tables don't grow unbounded. `cloudflare-worker.ts`
is a custom Worker entrypoint (wrangler `main`) that re-uses the OpenNext-generated
`fetch` handler and adds `scheduled`.

Provisioning + schema (already done):

```
npx wrangler d1 create ait-db                                    # → database_id (in wrangler.jsonc)
npx wrangler d1 execute ait-db --remote --file=./db/schema.sql
```

Build + deploy:

```
npm run deploy     # opennextjs-cloudflare build && ... deploy
npm run preview    # local workerd preview
npm run cf-typegen # regenerate cloudflare-env.d.ts after binding changes
```

**Build note.** The Cloudflare worker cannot load Next 16's default Turbopack
server chunks (runtime `ChunkLoadError`), so the deploy path builds with webpack
via `npm run build:cf`, wired through `buildCommand` in `open-next.config.ts`.
Local `npm run build` / `next dev` keep using the Turbopack default.

**Observability.** `observability.enabled` is on in `wrangler.jsonc`; tail live
logs with `npx wrangler tail ait-staging`.

**Staging hygiene.** An `X-Robots-Tag: noindex, nofollow` header (in
`next.config.ts`) keeps the staging deploy out of search indexes — remove/gate it
when promoting to a real production domain.

### Later steps (documented, not enabled)

1. **Real email provider** — replace the `sendMagicLink()` body in
   `src/app/api/auth/request-link/route.ts` with a Resend/Postmark call, set
   `DEV_MAILBOX=false`, and add the provider key as a Worker secret
   (`npx wrangler secret put <PROVIDER_API_KEY>`). One function; nothing else
   changes. Then flip staging to `MOCK_AUTH=false` to make real auth the live path.
2. **Real AI** — `npx wrangler secret put ANTHROPIC_API_KEY`, then set
   `MOCK_AI=false` in `wrangler.jsonc` `vars` and redeploy. The AI routes already
   require a valid session, so the key is not an open cost endpoint.

## Security — before client pilot

The following are **required gates before real auth (`MOCK_AUTH=false`) or a real
API key goes live to any client**. They are tracked here and intentionally NOT
built in this wave; staging stays a mocked demo until they land.

1. **Rate limiting + Turnstile on `/api/auth/request-link`** (H1/H2) — add a
   Cloudflare Rate Limiting rule and a Turnstile (CAPTCHA) challenge in front of
   the endpoint before real email is enabled. The in-app per-email 60-second
   cooldown is a floor, not a substitute — it does not stop distributed
   email-spray or mailbox-flooding of real users.
2. **Per-user AI budget** (M2) — before `MOCK_AI=false`, add a session-derived
   (per-user) rate limit / daily token budget on `/api/judge`, `/api/respond`,
   `/api/count-tokens`. Auth-gating (already in place) stops anonymous abuse but
   not a single authenticated user driving unbounded model cost.
3. **POST-the-token magic-link redesign** (M1, full fix) — the token currently
   travels in the callback URL (`GET ?token=`), so it can land in Workers Logs,
   browser history, and referrers. Redesign so the token is never placed in a URL
   or log: e.g. the email links to a page that POSTs the token to the callback,
   or exchange the URL token for a short-lived one server-side. This wave only
   mitigates the logging we control (token redacted from our own logs).
4. **Tenant-scoped-query lint/test** — when feature queries land (progress/XP,
   manager views), **every** tenant-scoped `SELECT`/`UPDATE`/`DELETE` must filter
   on the session-derived `user_id`/`tenant_id` (via `forUser`/`forTenant` in
   `src/lib/db`). Add a lint rule or test that fails any tenant-table query
   without such a predicate — D1 has no row-level security, so this layer is the
   only enforcement.
