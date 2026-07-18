import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext Cloudflare adapter configuration.
 *
 * Defaults are sufficient for this staging deploy: no external incremental cache
 * override is configured, so ISR/data-cache falls back to the in-worker default.
 * The D1 binding (env.DB) is declared in wrangler.jsonc and reached at runtime
 * via getCloudflareContext() in src/lib/db.
 *
 * buildCommand: the Cloudflare worker runtime cannot load Next 16's default
 * Turbopack server chunks (ChunkLoadError at runtime), so the deploy path builds
 * with webpack via `npm run build:cf`. Local `npm run build` / `next dev` keep
 * using the Turbopack default and are unaffected.
 */
const config = defineCloudflareConfig();
config.buildCommand = "npm run build:cf";

export default config;
