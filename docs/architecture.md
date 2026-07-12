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

The interface is deliberately backend-agnostic. The planned real
implementation is a **Cloudflare D1-backed session store fronted by
passwordless magic-link email sign-in**: a Worker mints a one-time token
(`login_tokens`), emails it, and on click creates a `sessions` row and sets the
same `scaffold_session` cookie the mock uses. Because the interface does not
change, swapping the mock for the D1 implementation touches no callers.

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

Single access point for the Cloudflare D1 binding (`env.DB`). A stub today; the
real auth/progress implementations build against `getDb()` so they never reach
for the raw binding directly.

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

Real auth is not implemented yet — keep `MOCK_AUTH=true` for now. When the
Cloudflare D1 + magic-link implementation lands, sign-in will be enabled by
setting `MOCK_AUTH=false` and providing `AUTH_SESSION_SECRET` and the
magic-link email provider key; no caller code changes.

## Cloudflare deployment (planned)

`wrangler.jsonc` declares the D1 binding (`DB`) and `db/schema.sql` holds the
placeholder schema. Provisioning:

```
npx wrangler d1 create scaffold
npx wrangler d1 execute scaffold --file=./db/schema.sql   # then set database_id in wrangler.jsonc
```

Deploying the Next.js app to Cloudflare Workers will use the OpenNext Cloudflare
adapter (`@opennextjs/cloudflare`), which exposes the D1 binding to the server
runtime (wired up via `src/lib/db`). The adapter is not installed yet — this is
the next infrastructure step; standard `next dev` / `next build` are unaffected
in the meantime.
