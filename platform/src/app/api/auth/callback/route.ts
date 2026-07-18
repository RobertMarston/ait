import { NextResponse } from "next/server";
import { SESSION_COOKIE, LOGIN_STATE_COOKIE } from "@/lib/auth";
import {
  consumeLoginToken,
  createSession,
  SESSION_TTL_SECONDS,
} from "@/lib/auth/magic-link";

/**
 * GET /api/auth/callback?token=...
 *
 * Passwordless sign-in, step 2. Verifies the token (hash match + unexpired +
 * unused) AND the state cookie set at request time (login-CSRF / session-fixation
 * defense, L1), marks the token used, creates a 30-day session row, sets the
 * httpOnly scaffold_session cookie, and redirects home. On any failure redirects
 * to /login?error=invalid without setting a session cookie. The one-time state
 * cookie is always cleared.
 */

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token");

  // Read the login-CSRF state cookie from the incoming request.
  const state = request.headers
    .get("cookie")
    ?.split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${LOGIN_STATE_COOKIE}=`))
    ?.slice(LOGIN_STATE_COOKIE.length + 1);

  const clearState = (res: NextResponse): NextResponse => {
    res.cookies.delete(LOGIN_STATE_COOKIE);
    return res;
  };
  const fail = () =>
    clearState(
      NextResponse.redirect(new URL("/login?error=invalid", url.origin)),
    );

  if (!token) return fail();

  try {
    const user = await consumeLoginToken(token, state);
    if (!user) return fail();

    const session = await createSession(user.id);

    const response = clearState(NextResponse.redirect(new URL("/", url.origin)));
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
    return fail();
  }
}
