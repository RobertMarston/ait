import "server-only";

/**
 * Database seam (Cloudflare D1).
 *
 * The planned data + auth backend is Cloudflare D1, bound to the Worker at
 * runtime as `env.DB` (see `wrangler.jsonc`). Under the OpenNext Cloudflare
 * adapter, that binding is reachable via `getCloudflareContext().env.DB`.
 *
 * This module is the single access point for that binding so callers (auth,
 * progress tracking, XP, team/building state) never reach for the raw binding
 * directly. It is intentionally a stub until the Cloudflare adapter is wired
 * up — see docs/architecture.md.
 */

/**
 * Minimal shape of a Cloudflare D1 database, so callers can type against it
 * before the `@cloudflare/workers-types` binding is available in the runtime.
 */
export interface D1Like {
  prepare(query: string): unknown;
  batch(statements: unknown[]): Promise<unknown[]>;
  exec(query: string): Promise<unknown>;
}

/**
 * Return the D1 database binding.
 *
 * Throws until the Cloudflare runtime binding is wired up. Nothing in the
 * mock-mode code path calls this yet; it exists so the real auth/progress
 * implementations have a stable seam to build against.
 */
export function getDb(): D1Like {
  throw new Error(
    "Cloudflare D1 binding is not wired up yet. Configure the OpenNext " +
      "Cloudflare adapter and expose env.DB here. See docs/architecture.md.",
  );
}
