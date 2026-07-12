-- Scaffold data model (Cloudflare D1 / SQLite).
--
-- Placeholder schema for the planned D1 backend. Apply with:
--   npx wrangler d1 execute scaffold --file=./db/schema.sql
--
-- Auth is passwordless (magic links): a sign-in mints a one-time token row,
-- and consuming the link creates a session row. The session cookie set by
-- src/lib/auth holds the session id.

CREATE TABLE IF NOT EXISTS tenants (
  id         TEXT PRIMARY KEY,
  name       TEXT NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS teams (
  id         TEXT PRIMARY KEY,
  tenant_id  TEXT NOT NULL REFERENCES tenants(id),
  name       TEXT NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE TABLE IF NOT EXISTS users (
  id         TEXT PRIMARY KEY,
  tenant_id  TEXT NOT NULL REFERENCES tenants(id),
  team_id    TEXT NOT NULL REFERENCES teams(id),
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL,
  xp         INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

-- One-time magic-link tokens.
CREATE TABLE IF NOT EXISTS login_tokens (
  token      TEXT PRIMARY KEY,
  email      TEXT NOT NULL,
  expires_at INTEGER NOT NULL,
  consumed   INTEGER NOT NULL DEFAULT 0
);

-- Active sessions (session id is stored in the session cookie).
CREATE TABLE IF NOT EXISTS sessions (
  id         TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL REFERENCES users(id),
  expires_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);
