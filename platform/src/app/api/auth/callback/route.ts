import { NextResponse } from "next/server";
import { SESSION_COOKIE, LOGIN_STATE_COOKIE } from "@/lib/auth";
import {
  consumeLoginToken,
  createSession,
  SESSION_TTL_SECONDS,
} from "@/lib/auth/magic-link";

/**
 * POST /api/auth/callback   { token }
 *
 * Passwordless sign-in, step 2 (gate M1-full: the token is delivered in the
 * POST body, NEVER in a URL). The emailed link opens /auth/verify, which carries
 * the token in the URL *fragment* (never sent to the server, never logged, never
 * in a Referer) and immediately POSTs it here as JSON.
 *
 * This handler verifies the token (hash match + unexpired + unused) AND the
 * state cookie set at request time (login-CSRF / session-fixation defense, L1),
 * marks the token used, creates a 30-day session row, sets the httpOnly
 * scaffold_session cookie, and returns `{ ok: true }`. On any failure it returns
 * a generic 401 without setting a session cookie. The one-time state cookie is
 * always cleared. There is deliberately NO GET handler — a token must never ride
 * in a query string.
 *
 * CSRF: the state nonce cookie (httpOnly, set only in the browser that requested
 * the link) must match the token's bound state, so a session can't be fixated
 * cross-site. As defense-in-depth we also reject cross-origin POSTs via Origin.
 */

export const dynamic = "force-dynamic";

function readCookie(request: Request, name: string): string | undefined {
  return request.headers
    .get("cookie")
    ?.split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

export async function POST(request: Request) {
  const url = new URL(request.url);

  const clearState = (res: NextResponse): NextResponse => {
    res.cookies.delete(LOGIN_STATE_COOKIE);
    return res;
  };
  const fail = (status = 401) =>
    clearState(
      NextResponse.json({ ok: false, error: "Invalid or expired link." }, { status }),
    );

  // Defense-in-depth CSRF (fail-closed): the auto-POST from /auth/verify is
  // same-origin, so require positive same-origin proof. A browser POST includes
  // an Origin header (must match ours); if Origin is absent we require
  // Sec-Fetch-Site: same-origin. Anything else — including neither header — is
  // rejected. (The state-nonce check below is the primary protection.)
  const origin = request.headers.get("origin");
  const secFetchSite = request.headers.get("sec-fetch-site");
  const sameOrigin = origin
    ? origin === url.origin
    : secFetchSite === "same-origin";
  if (!sameOrigin) return fail(403);

  // Read the login-CSRF state cookie set at request time.
  const state = readCookie(request, LOGIN_STATE_COOKIE);

  let token: string | undefined;
  try {
    const body = (await request.json()) as { token?: unknown };
    if (typeof body.token === "string") token = body.token;
  } catch {
    return fail(400);
  }
  if (!token) return fail(400);

  try {
    const user = await consumeLoginToken(token, state);
    if (!user) return fail();

    const session = await createSession(user.id);

    const response = clearState(
      NextResponse.json({ ok: true, redirect: "/" }, { status: 200 }),
    );
    response.cookies.set(SESSION_COOKIE, session.id, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    });
    return response;
  } catch (err) {
    console.error("[auth/callback] error:", err);
    return fail(500);
  }
}
