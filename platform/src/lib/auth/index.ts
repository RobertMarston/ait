import "server-only";
import { cookies } from "next/headers";

/**
 * Auth service seam.
 *
 * The public surface — `getSession`, `signIn`, `signOut` — is deliberately
 * backend-agnostic so callers never depend on how auth is implemented. Today it
 * is a cookie-based mock session; the planned real implementation is a
 * Cloudflare D1-backed session store fronted by passwordless magic-link email
 * sign-in (a Cloudflare Worker mints a one-time token, emails it, and on
 * click creates a D1 session row and sets the same session cookie this mock
 * uses). Because the interface is unchanged, swapping the mock for the D1
 * implementation will not touch any caller.
 *
 * When `MOCK_AUTH === 'true'` (the default in local dev) a seeded demo user is
 * returned without any real credential exchange.
 */

export interface User {
  id: string;
  name: string;
  teamId: string;
  tenantId: string;
}

export interface Session {
  user: User;
}

export const SESSION_COOKIE = "scaffold_session";
/** Login-CSRF state/nonce cookie, set at request-link and verified at callback. */
export const LOGIN_STATE_COOKIE = "scaffold_login_state";

/** The seeded demo user used while MOCK_AUTH is on. */
export const DEMO_USER: User = {
  id: "user-demo",
  name: "Demo Learner",
  teamId: "team-demo",
  tenantId: "tenant-demo",
};

function isMockAuth(): boolean {
  return process.env.MOCK_AUTH === "true";
}

/**
 * Return the current session, or `null` if the visitor is not signed in.
 *
 * Mock mode: returns the demo session whenever the demo cookie is present, and
 * transparently establishes it on first read so the app is usable out of the
 * box without an explicit sign-in step.
 */
export async function getSession(): Promise<Session | null> {
  if (isMockAuth()) {
    const store = await cookies();
    if (!store.get(SESSION_COOKIE)) {
      // Best-effort: establishing the cookie is only allowed in a Server
      // Action / Route Handler context. If we can't set it here (e.g. during
      // a plain render), still report the demo session.
      try {
        store.set(SESSION_COOKIE, DEMO_USER.id, {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
        });
      } catch {
        /* read-only cookie context — ignore */
      }
    }
    return { user: DEMO_USER };
  }

  // Real (Cloudflare D1) implementation: read SESSION_COOKIE, look up the
  // session row in D1 (env.DB), and hydrate the associated user. Never throws on
  // a bad/absent cookie — an unauthenticated visitor is simply `null`.
  const store = await cookies();
  const sessionId = store.get(SESSION_COOKIE)?.value;
  if (!sessionId) return null;

  const { getUserBySession } = await import("./magic-link");
  const user = await getUserBySession(sessionId);
  return user ? { user } : null;
}

/**
 * Begin a sign-in. In mock mode this immediately establishes the demo session.
 * The real implementation will accept an email, trigger the magic-link Worker,
 * and return once the link has been consumed.
 */
export async function signIn(): Promise<Session> {
  if (isMockAuth()) {
    const store = await cookies();
    store.set(SESSION_COOKIE, DEMO_USER.id, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });
    return { user: DEMO_USER };
  }

  throw new Error(
    "Real auth (Cloudflare D1 + magic links) is not implemented yet. Set MOCK_AUTH=true for local dev.",
  );
}

/** Clear the current session: delete the D1 session row (real mode) + cookie. */
export async function signOut(): Promise<void> {
  const store = await cookies();
  const sessionId = store.get(SESSION_COOKIE)?.value;

  if (!isMockAuth() && sessionId) {
    try {
      const { deleteSession } = await import("./magic-link");
      await deleteSession(sessionId);
    } catch {
      // Best-effort: still clear the cookie even if the row delete fails.
    }
  }

  store.delete(SESSION_COOKIE);
}
