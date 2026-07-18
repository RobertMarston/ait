import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { Button } from "@/components/ui";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign in · Scaffold",
};

export const dynamic = "force-dynamic";

/**
 * Passwordless sign-in page. Lives outside the (learner) route group so it has
 * no learner chrome. Uses the design tokens (works in both themes). When a
 * session already exists it shows a signed-in state with a sign-out control.
 */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const session = await getSession();
  const { error } = await searchParams;
  const hasError = error === "invalid";

  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-col justify-center gap-8 px-6 py-16">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span aria-hidden className="text-lg text-accent">
            ▚
          </span>
          <span className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-ink">
            Scaffold
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-ink">Sign in</h1>
        <p className="text-sm text-ink-muted">
          Passwordless sign-in. Enter your email and we&apos;ll send a one-time
          link.
        </p>
      </div>

      {session ? (
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-elev-1">
          <p className="text-sm text-ink">
            Signed in as{" "}
            <span className="font-medium">{session.user.name}</span>.
          </p>
          <form action="/api/auth/signout" method="post">
            <Button type="submit" variant="secondary" fullWidth>
              Sign out
            </Button>
          </form>
        </div>
      ) : (
        <LoginForm initialError={hasError} />
      )}
    </main>
  );
}
