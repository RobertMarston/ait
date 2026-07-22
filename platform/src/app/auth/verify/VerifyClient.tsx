"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Magic-link verification step (gate M1-full).
 *
 * The emailed link is `/auth/verify#token=<token>` — the token rides in the URL
 * *fragment*, which the browser NEVER sends to the server (so it can't land in
 * Workers request logs) and NEVER puts in a Referer header. On mount we:
 *   1. read the token from `location.hash`,
 *   2. immediately scrub it from the address bar + history (replaceState),
 *   3. POST it (in the JSON body, not a query) to /api/auth/callback, which sets
 *      the session cookie and returns `{ ok, redirect }`,
 *   4. navigate to the returned path on success, or /login?error=invalid on
 *      failure.
 *
 * The state-nonce cookie set at request time rides along automatically (same
 * origin) so the callback's login-CSRF / session-fixation check still holds.
 */
export function VerifyClient() {
  const [failed, setFailed] = useState(false);
  const ran = useRef(false);

  useEffect(() => {
    // Guard against React 19 StrictMode double-invoke consuming the token twice.
    if (ran.current) return;
    ran.current = true;

    const hash = window.location.hash.startsWith("#")
      ? window.location.hash.slice(1)
      : window.location.hash;
    const token = new URLSearchParams(hash).get("token");

    // Scrub the token from the address bar + browser history immediately.
    window.history.replaceState(null, "", window.location.pathname);

    if (!token) {
      window.location.replace("/login?error=invalid");
      return;
    }

    (async () => {
      try {
        const res = await fetch("/api/auth/callback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          redirect?: string;
        };
        if (res.ok && data.ok) {
          window.location.replace(data.redirect ?? "/");
        } else {
          setFailed(true);
          window.location.replace("/login?error=invalid");
        }
      } catch {
        setFailed(true);
        window.location.replace("/login?error=invalid");
      }
    })();
  }, []);

  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <span aria-hidden className="text-lg text-accent">
        ▚
      </span>
      <p className="text-sm text-ink-muted" role="status" aria-live="polite">
        {failed ? "That sign-in link was invalid or has expired." : "Signing you in…"}
      </p>
    </main>
  );
}

export default VerifyClient;
