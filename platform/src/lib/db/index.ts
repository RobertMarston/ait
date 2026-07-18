import "server-only";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { Session } from "@/lib/auth";

/**
 * Database seam (Cloudflare D1).
 *
 * ── DOCTRINE: this layer IS the row-level security ─────────────────────────
 * All tenant-scoped access derives identity from the verified session. No
 * caller-supplied tenant/user ids. D1 has no RLS — this layer IS the RLS.
 *
 * Feature code (progress/XP/team state, later waves) MUST go through the scoped
 * accessors {@link forUser} / {@link forTenant}, which inject the user_id /
 * tenant_id taken from a {@link Session} (itself derived from the httpOnly
 * session cookie via `getSession()`), never from request params, headers, or
 * body. The raw {@link getDb} handle is reserved for the auth/system layer,
 * whose queries run *before* a session exists (login by email, token + session
 * creation) and are therefore inherently cross-tenant.
 *
 * ── Runtime ────────────────────────────────────────────────────────────────
 * The binding (`env.DB`) only exists inside the Cloudflare Workers runtime — the
 * deployed app and `opennextjs-cloudflare preview`. It is NOT present in
 * `next dev`, so these throw a helpful error there. Local dev stays fully mocked
 * (MOCK_AUTH=true), and nothing on the mock path calls into D1.
 */

/**
 * Low-level D1 handle. AUTH/SYSTEM USE ONLY — feature code must use the scoped
 * accessors below so identity can never be spoofed by a caller.
 *
 * `D1Database` is provided ambiently by cloudflare-env.d.ts (regenerate with
 * `npm run cf-typegen` after changing bindings in wrangler.jsonc).
 *
 * @throws if called outside the Workers runtime, or if the DB binding is absent.
 */
export function getDb(): D1Database {
  let env: CloudflareEnv | undefined;
  try {
    env = getCloudflareContext().env;
  } catch (cause) {
    throw new Error(
      "Cloudflare D1 is only available in the Workers runtime (deployed app or " +
        "`npm run preview`). It is not present under `next dev`; keep MOCK_AUTH=true " +
        "for local dev. See docs/architecture.md.",
      { cause },
    );
  }

  const db = env?.DB;
  if (!db) {
    throw new Error(
      "env.DB (D1 binding) is not configured. Check d1_databases in wrangler.jsonc " +
        "and rerun `npm run cf-typegen`.",
    );
  }
  return db;
}

/**
 * A user-scoped D1 accessor. The `userId` / `teamId` / `tenantId` are taken from
 * the verified session — a caller cannot pass in a different id. Feature queries
 * MUST filter on these fields (e.g. `WHERE user_id = ?`) so a user can only ever
 * read/write their own rows.
 */
export interface UserScope {
  readonly userId: string;
  readonly teamId: string;
  readonly tenantId: string;
  readonly db: D1Database;
}

/** Scope all data access to the signed-in user (identity from the session). */
export function forUser(session: Session): UserScope {
  const { id, teamId, tenantId } = session.user;
  return { userId: id, teamId, tenantId, db: getDb() };
}

/**
 * A tenant-scoped D1 accessor (e.g. manager/admin aggregate reads). The
 * `tenantId` is taken from the verified session; tenant-scoped queries MUST
 * filter on it so one tenant can never read another's data.
 */
export interface TenantScope {
  readonly tenantId: string;
  readonly db: D1Database;
}

/** Scope all data access to the signed-in user's tenant (identity from session). */
export function forTenant(session: Session): TenantScope {
  return { tenantId: session.user.tenantId, db: getDb() };
}
