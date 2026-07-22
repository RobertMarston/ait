// Custom Cloudflare Worker entrypoint.
//
// Wraps the OpenNext-generated fetch handler (which serves the Next.js app) and
// adds a `scheduled` (Cron Trigger) handler for auth-table maintenance (H2):
// deleting spent/expired login tokens and expired sessions so those tables don't
// grow unbounded. The cleanup runs directly against env.DB (the cron context has
// no request scope), and is inlined here to keep this bundle free of the app's
// path aliases / server-only imports.
//
// wrangler.jsonc `main` points at this file; the OpenNext build still produces
// `.open-next/worker.js`, which we re-use for `fetch`.
//
// @ts-ignore `.open-next/worker.js` is generated at build time
import { default as handler } from "./.open-next/worker.js";

export default {
  fetch: handler.fetch,

  async scheduled(
    _event: ScheduledController,
    env: CloudflareEnv,
    ctx: ExecutionContext,
  ) {
    ctx.waitUntil(
      (async () => {
        try {
          const now = Math.floor(Date.now() / 1000);
          const tokens = await env.DB.prepare(
            "DELETE FROM login_tokens WHERE used_at IS NOT NULL OR expires_at < ?1",
          )
            .bind(now)
            .run();
          const sessions = await env.DB.prepare(
            "DELETE FROM sessions WHERE expires_at < ?1",
          )
            .bind(now)
            .run();
          // AI-budget counters (gate M2): drop buckets older than a day; only
          // the current minute/day windows are ever consulted.
          const counters = await env.DB.prepare(
            "DELETE FROM usage_counters WHERE window_start < ?1",
          )
            .bind(now - 86_400)
            .run();
          console.log(
            `[cron] auth cleanup: removed ${tokens.meta.changes ?? 0} tokens, ${sessions.meta.changes ?? 0} sessions, ${counters.meta.changes ?? 0} usage counters`,
          );
        } catch (err) {
          console.error("[cron] auth cleanup failed:", err);
        }
      })(),
    );
  },
} satisfies ExportedHandler<CloudflareEnv>;
