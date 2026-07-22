-- Scaffold data model (Cloudflare D1 / SQLite).
--
-- Apply remotely (staging) with:
--   npx wrangler d1 execute ait-db --remote --file=./db/schema.sql
--
-- Multi-tenant learning platform. Auth is passwordless (magic links): a sign-in
-- mints a one-time login_tokens row (only a SHA-256 hash of the token is stored),
-- and consuming the link creates a sessions row. The scaffold_session cookie set
-- by src/lib/auth holds the session id.
--
-- Statements are idempotent (IF NOT EXISTS / INSERT OR IGNORE) so re-applying the
-- file is safe.

-- ─────────────────────────────────────────────────────────── Tenancy & identity

CREATE TABLE IF NOT EXISTS tenants (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  branding      TEXT,               -- JSON: { logo, colors, ... }
  enabled_packs TEXT,               -- JSON array of content-pack ids
  created_at    INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS teams (
  id               TEXT PRIMARY KEY,
  tenant_id        TEXT NOT NULL REFERENCES tenants(id),
  name             TEXT NOT NULL,
  structure_choice TEXT,            -- team's chosen building/structure metaphor
  created_at       INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS users (
  id         TEXT PRIMARY KEY,
  tenant_id  TEXT NOT NULL REFERENCES tenants(id),
  team_id    TEXT NOT NULL REFERENCES teams(id),
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL,
  role       TEXT NOT NULL DEFAULT 'learner'
               CHECK (role IN ('learner', 'manager', 'admin')),
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX IF NOT EXISTS idx_users_tenant ON users(tenant_id);
CREATE INDEX IF NOT EXISTS idx_users_team   ON users(team_id);

-- Federated identities for future OIDC / SSO. A user may have several (one per
-- provider). `subject` is the provider's stable subject id for the user.
CREATE TABLE IF NOT EXISTS identities (
  user_id    TEXT NOT NULL REFERENCES users(id),
  provider   TEXT NOT NULL,
  subject    TEXT NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  UNIQUE (provider, subject)
);

CREATE INDEX IF NOT EXISTS idx_identities_user ON identities(user_id);

-- ─────────────────────────────────────────────────────────────────────── Auth

-- One-time magic-link tokens. Only the SHA-256 hash of the token is stored, so a
-- database leak never yields a usable link. email is kept for the (rare) case a
-- token is minted before a user row exists; user_id is the resolved user.
CREATE TABLE IF NOT EXISTS login_tokens (
  token_hash TEXT PRIMARY KEY,
  user_id    TEXT REFERENCES users(id),
  email      TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  used_at    INTEGER,
  -- SHA-256 of the login-CSRF state/nonce; the callback requires the matching
  -- scaffold_login_state cookie (login-CSRF / session-fixation defense).
  state_hash TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX IF NOT EXISTS idx_login_tokens_email ON login_tokens(email);

-- Active sessions (session id is stored in the scaffold_session cookie).
CREATE TABLE IF NOT EXISTS sessions (
  id         TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL REFERENCES users(id),
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

-- ───────────────────────────────────────────────────── AI spend budget (gate M2)
--
-- Per-user rate-limit + daily-budget counters for the AI routes (/api/judge,
-- /api/respond, /api/count-tokens). Keyed by the session-derived user_id (never
-- a caller-supplied id). `scope` names a bucket ('model-min', 'model-day',
-- 'count-min', 'count-day'); `window_start` is the epoch-second start of that
-- bucket's rolling window. Each request does one atomic UPSERT that increments
-- request_count/token_estimate and RETURNs the new totals (SQLite serializes
-- writes, so the count can't be undercounted under concurrency — this is why the
-- counter lives in D1, not eventually-consistent KV). Old rows are pruned by the
-- daily auth-cleanup cron (see cloudflare-worker.ts).
CREATE TABLE IF NOT EXISTS usage_counters (
  user_id        TEXT NOT NULL,
  scope          TEXT NOT NULL,
  window_start   INTEGER NOT NULL,
  request_count  INTEGER NOT NULL DEFAULT 0,
  token_estimate INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, scope, window_start)
);

CREATE INDEX IF NOT EXISTS idx_usage_counters_window ON usage_counters(window_start);

-- ─────────────────────────────────────────────────────── Progress (schema only)
--
-- Schema is provisioned this wave, but the app still reads/writes progress via
-- localStorage (see src/lib/progress). These tables are the D1 target the store
-- swaps onto later; nothing writes to them yet.

CREATE TABLE IF NOT EXISTS screen_progress (
  user_id      TEXT NOT NULL REFERENCES users(id),
  screen_id    TEXT NOT NULL,
  completed_at INTEGER,
  xp           INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, screen_id)
);

-- DOCTRINE: No prompt-text column by design — learner prompt bodies are never
-- persisted (data-minimization commitment, 2026-07-17). Do not add one.
CREATE TABLE IF NOT EXISTS drill_attempts (
  user_id     TEXT NOT NULL REFERENCES users(id),
  screen_id   TEXT NOT NULL,
  first_score INTEGER,
  best_score  INTEGER,
  last_score  INTEGER,
  dimensions  TEXT,                 -- JSON: per-dimension scores (numbers only)
  attempts    INTEGER NOT NULL DEFAULT 0,
  updated_at  INTEGER NOT NULL DEFAULT (unixepoch()),
  PRIMARY KEY (user_id, screen_id)
);

CREATE TABLE IF NOT EXISTS quiz_results (
  user_id          TEXT NOT NULL REFERENCES users(id),
  screen_id        TEXT NOT NULL,
  first_try_correct INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, screen_id)
);

CREATE TABLE IF NOT EXISTS presence (
  user_id TEXT NOT NULL REFERENCES users(id),
  day     TEXT NOT NULL,            -- DATE as ISO 'YYYY-MM-DD'
  UNIQUE (user_id, day)
);

-- ──────────────────────────────────────────────────────────────────────── Seed
-- Demo tenant / team / learner, consistent with DEMO_USER in src/lib/auth.

INSERT OR IGNORE INTO tenants (id, name, branding, enabled_packs) VALUES
  ('tenant-demo', 'Demo Tenant', '{}',
   '["core-101","core-201","core-301","core-401","addon-copilot","elective-aec"]');

INSERT OR IGNORE INTO teams (id, tenant_id, name, structure_choice) VALUES
  ('team-demo', 'tenant-demo', 'Bridge Div. East', NULL);

INSERT OR IGNORE INTO users (id, tenant_id, team_id, email, name, role) VALUES
  ('user-demo', 'tenant-demo', 'team-demo', 'demo@scaffold.dev', 'Demo Learner', 'learner');
