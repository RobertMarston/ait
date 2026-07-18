import { NextResponse } from "next/server";
import { signOut } from "@/lib/auth";

/**
 * POST /api/auth/signout
 *
 * Clears the current session (deletes the D1 session row + the scaffold_session
 * cookie via the auth seam) and redirects to /login.
 */

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  await signOut();
  return NextResponse.redirect(new URL("/login", new URL(request.url).origin), {
    status: 303,
  });
}
