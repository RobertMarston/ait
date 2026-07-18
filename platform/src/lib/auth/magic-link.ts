import "server-only";
import { getDb } from "@/lib/db";
import type { User } from "./index";

/**
 * Magic-link auth internals (Cloudflare D1).
 *
 * Passwordless sign-in:
 *   1. request  — mint a one-time token, store only its SHA-256 hash + a 15-min
 *      expiry in `login_tokens`, and "send" the link (see the send seam below).
 *   2. callback — verify the token's hash/expiry/unused-ness, mark it used, and
 *      create a 30-day `sessions` row. The session id goes in the cookie.
 *
 * Only token *hashes* are persisted, so a DB leak never yields a usable link.
 * This module never runs on the mock path; it assumes `getDb()` is available
 * (i.e. the Workers runtime).
 */

const TOKEN_TTL_SECONDS = 15 * 60; // 15 minutes
const SESSION_TTL_SECONDS = 30 * 24 * 60 * 60; // 30 days

function nowSeconds(): number {
  return Math.floor(Date.now() / 1000);
}

/** SHA-256 → lowercase hex, via Web Crypto (present in Workers and Node 20+). */
async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** A high-entropy, URL-safe one-time token (32 random bytes as hex). */
function generateToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

interface UserRow {
  id: string;
  tenant_id: string;
  team_id: string;
  email: string;
  name: string;
  role: string;
}

function toUser(row: UserRow): User {
  return {
    id: row.id,
    name: row.name,
    teamId: row.team_id,
    tenantId: row.tenant_id,
  };
}

/** Look up a user by email (case-insensitive). Returns null if none. */
export async function findUserByEmail(email: string): Promise<User | null> {
  const row = await getDb()
    .prepare(
      "SELECT id, tenant_id, team_id, email, name, role FROM users WHERE email = ?1 COLLATE NOCASE",
    )
    .bind(email.trim())
    .first<UserRow>();
  return row ? toUser(row) : null;
}

/** A random state/nonce value for the login-CSRF cookie (16 bytes as hex). */
export function generateState(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Mint a one-time login token for a known user and persist only its hash.
 * Returns the raw token — hand it straight into the magic link, never store it.
 *
 * `state` binds the token to the browser that requested it (login-CSRF /
 * session-fixation defense, L1): only its SHA-256 hash is stored, and the
 * callback requires the matching `scaffold_login_state` cookie. Note this
 * enforces same-browser sign-in (a cross-device magic link would fail the state
 * check) — an acceptable tradeoff until a real email provider lands.
 */
export async function createLoginToken(
  userId: string,
  email: string,
  state: string,
): Promise<string> {
  const token = generateToken();
  const tokenHash = await sha256Hex(token);
  const stateHash = await sha256Hex(state);
  const expiresAt = nowSeconds() + TOKEN_TTL_SECONDS;

  await getDb()
    .prepare(
      "INSERT INTO login_tokens (token_hash, user_id, email, expires_at, state_hash) VALUES (?1, ?2, ?3, ?4, ?5)",
    )
    .bind(tokenHash, userId, email.trim(), expiresAt, stateHash)
    .run();

  return token;
}

/**
 * Timing-equalization: perform work comparable to minting a token (the two
 * SHA-256 hashes) without any DB write, so the unknown-email / cooling paths
 * aren't a latency oracle for account enumeration (H1). Best-effort — the DB
 * INSERT on the mint path is not perfectly matched, but the dominant crypto cost
 * is, and the response body + headers are already identical.
 */
export async function equalizeTokenWork(): Promise<void> {
  const filler = generateToken();
  await sha256Hex(filler);
  await sha256Hex(generateState());
}

/**
 * Cost control: has a login token for this email been minted within the last
 * `withinSeconds`? Used to enforce a per-email cooldown so the request-link
 * endpoint can't be spammed into unbounded D1 writes. (Production adds a
 * Cloudflare rate-limiting rule in front — see docs/architecture.md.)
 */
export async function recentLoginTokenExists(
  email: string,
  withinSeconds: number,
): Promise<boolean> {
  const cutoff = nowSeconds() - withinSeconds;
  const row = await getDb()
    .prepare(
      "SELECT 1 AS hit FROM login_tokens WHERE email = ?1 COLLATE NOCASE AND created_at >= ?2 LIMIT 1",
    )
    .bind(email.trim(), cutoff)
    .first<{ hit: number }>();
  return row != null;
}

/**
 * Verify a raw token and, if valid+unused+unexpired, mark it used and return the
 * associated user. Returns null on any failure (unknown/expired/already-used).
 */
export async function consumeLoginToken(
  token: string,
  state: string | undefined,
): Promise<User | null> {
  // Login-CSRF / session-fixation defense (L1): the callback must present the
  // state cookie set at request time; a token whose state can't be matched is
  // rejected before any session is created.
  if (!state) return null;

  const tokenHash = await sha256Hex(token);
  const stateHash = await sha256Hex(state);
  const db = getDb();

  const row = await db
    .prepare(
      "SELECT user_id, expires_at, used_at, state_hash FROM login_tokens WHERE token_hash = ?1",
    )
    .bind(tokenHash)
    .first<{
      user_id: string | null;
      expires_at: number;
      used_at: number | null;
      state_hash: string | null;
    }>();

  if (!row || row.used_at != null || !row.user_id) return null;
  if (row.expires_at < nowSeconds()) return null;
  if (!row.state_hash || row.state_hash !== stateHash) return null;

  // Mark used atomically (only if still unused), guarding against double-spend.
  const marked = await db
    .prepare("UPDATE login_tokens SET used_at = ?1 WHERE token_hash = ?2 AND used_at IS NULL")
    .bind(nowSeconds(), tokenHash)
    .run();
  if (!marked.meta.changes) return null;

  const userRow = await db
    .prepare(
      "SELECT id, tenant_id, team_id, email, name, role FROM users WHERE id = ?1",
    )
    .bind(row.user_id)
    .first<UserRow>();

  return userRow ? toUser(userRow) : null;
}

/** Create a 30-day session row. Returns the session id + expiry (epoch seconds). */
export async function createSession(userId: string): Promise<{ id: string; expiresAt: number }> {
  const id = crypto.randomUUID();
  const expiresAt = nowSeconds() + SESSION_TTL_SECONDS;
  await getDb()
    .prepare("INSERT INTO sessions (id, user_id, expires_at) VALUES (?1, ?2, ?3)")
    .bind(id, userId, expiresAt)
    .run();
  return { id, expiresAt };
}

/** Resolve a session id to its user, or null if missing/expired. */
export async function getUserBySession(sessionId: string): Promise<User | null> {
  const row = await getDb()
    .prepare(
      `SELECT u.id, u.tenant_id, u.team_id, u.email, u.name, u.role, s.expires_at AS session_expires
         FROM sessions s JOIN users u ON u.id = s.user_id
        WHERE s.id = ?1`,
    )
    .bind(sessionId)
    .first<UserRow & { session_expires: number }>();

  if (!row) return null;
  if (row.session_expires < nowSeconds()) {
    await deleteSession(sessionId);
    return null;
  }
  return toUser(row);
}

/** Delete a session row (sign-out / expiry cleanup). */
export async function deleteSession(sessionId: string): Promise<void> {
  await getDb().prepare("DELETE FROM sessions WHERE id = ?1").bind(sessionId).run();
}

export { SESSION_TTL_SECONDS };
