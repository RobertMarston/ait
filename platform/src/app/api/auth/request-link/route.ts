import { NextResponse } from "next/server";
import { z } from "zod";
import {
  findUserByEmail,
  createLoginToken,
  recentLoginTokenExists,
  equalizeTokenWork,
  generateState,
} from "@/lib/auth/magic-link";
import { LOGIN_STATE_COOKIE } from "@/lib/auth";

/**
 * POST /api/auth/request-link  { email }
 *
 * Passwordless sign-in, step 1. Finds the user by email; if they exist, mints a
 * one-time magic-link token (SHA-256 hash stored, 15-min expiry) and "sends" the
 * link. Always returns the SAME generic success response — and the SAME headers
 * (state cookie set unconditionally) — whether or not the email maps to a user,
 * so there's no account enumeration by body, header, or (best-effort) latency.
 *
 * SEND SEAM (dev-only mailbox): there is no email provider yet. The dev mailbox
 * may surface the raw link ONLY when auth itself is mocked (MOCK_AUTH === 'true').
 * In real-auth mode it is structurally forced OFF (see `devMailboxEnabled`), so a
 * DEV_MAILBOX config slip can never leak a login token to an anonymous caller.
 * Before real client use, replace the `sendMagicLink` body with a Resend/Postmark
 * call — that one function is the only send integration point.
 */

export const dynamic = "force-dynamic";

const bodySchema = z.object({
  email: z.string().email().max(320),
});

const GENERIC = {
  ok: true,
  message: "If that email has an account, a sign-in link is on its way.",
};

/** Per-email cooldown (seconds) between minted links — cost/abuse control. */
const REQUEST_COOLDOWN_SECONDS = 60;
/** State cookie lifetime — matches the 15-min token expiry. */
const STATE_COOKIE_MAX_AGE = 15 * 60;

/**
 * CRITICAL COUPLING (C1): the dev mailbox may ONLY ever expose a raw magic link
 * when auth is mocked. It is forced OFF whenever MOCK_AUTH !== 'true' regardless
 * of DEV_MAILBOX, so real-auth mode structurally cannot surface a token even if
 * DEV_MAILBOX is mistakenly left 'true'.
 */
function devMailboxEnabled(): boolean {
  return process.env.MOCK_AUTH === "true" && process.env.DEV_MAILBOX === "true";
}

/**
 * The single send integration point. Today: dev mailbox (mock auth only).
 * Replace this body with a real provider (Resend/Postmark) before client use.
 * Never logs the token/link — the link contains the bearer secret.
 */
async function sendMagicLink(email: string): Promise<void> {
  if (devMailboxEnabled()) {
    // Dev-only, mock-auth only: the link is returned to the caller (not logged).
    console.log(`[DEV_MAILBOX] magic link minted for ${email} (token redacted)`);
    return;
  }
  // No provider configured — nothing is sent. Deliberate no-op until a real
  // email integration replaces this. Does not log the link.
  console.warn("[auth] No email provider configured; magic link not delivered.");
}

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "A valid email is required." },
      { status: 400 },
    );
  }

  const email = parsed.data.email.trim();
  // State/nonce for login-CSRF defense (L1) — set on EVERY response (uniform
  // headers = no enumeration), bound into the token only when one is minted.
  const state = generateState();

  const attach = (res: NextResponse): NextResponse => {
    res.cookies.set(LOGIN_STATE_COOKIE, state, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: STATE_COOKIE_MAX_AGE,
    });
    return res;
  };

  try {
    // Uniform DB work for known/unknown email (H1): both branches run the lookup
    // and the cooldown SELECT before diverging.
    const user = await findUserByEmail(email);
    const cooling = await recentLoginTokenExists(email, REQUEST_COOLDOWN_SECONDS);

    let devLink: string | undefined;
    if (user && !cooling) {
      const token = await createLoginToken(user.id, email, state);
      const origin = new URL(request.url).origin;
      // Gate M1-full: the token rides in the URL *fragment*, so it is never sent
      // to the server, never logged, and never leaked via Referer. /auth/verify
      // reads the fragment client-side and POSTs the token to the callback.
      const link = `${origin}/auth/verify#token=${token}`;
      await sendMagicLink(email);
      if (devMailboxEnabled()) devLink = link;
    } else {
      // No token minted — match the crypto cost so timing doesn't leak existence.
      await equalizeTokenWork();
    }

    const payload = devLink
      ? { ...GENERIC, devMailbox: true, devLink }
      : GENERIC;
    return attach(NextResponse.json(payload, { status: 200 }));
  } catch (err) {
    // M3: static client error; details stay server-side only.
    console.error("[auth/request-link] error:", err);
    return attach(
      NextResponse.json({ error: "Request failed." }, { status: 500 }),
    );
  }
}
