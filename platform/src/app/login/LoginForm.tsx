"use client";

import { useState } from "react";
import { Button, TextInput } from "@/components/ui";

interface RequestResult {
  ok?: boolean;
  message?: string;
  error?: string;
  devMailbox?: boolean;
  devLink?: string;
}

/**
 * Email form for passwordless sign-in. POSTs to /api/auth/request-link and shows
 * the generic confirmation. When the server runs with DEV_MAILBOX=true (no email
 * provider yet) the response includes a one-time link, which we surface as a
 * clickable dev-only affordance so the flow is testable end to end.
 */
export function LoginForm({ initialError }: { initialError?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [result, setResult] = useState<RequestResult | null>(null);
  const [error, setError] = useState<string | null>(
    initialError ? "That sign-in link was invalid or has expired." : null,
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/auth/request-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data: RequestResult = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
        setStatus("idle");
        return;
      }
      setResult(data);
      setStatus("done");
    } catch {
      setError("Network error. Try again.");
      setStatus("idle");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-elev-1"
    >
      <TextInput
        label="Email"
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={status === "loading"}
        error={error ?? undefined}
      />

      <Button type="submit" fullWidth disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send sign-in link"}
      </Button>

      {status === "done" && result && (
        <div className="flex flex-col gap-2 rounded-md border border-border bg-surface-sunken p-4">
          <p className="text-sm text-ink">{result.message}</p>

          {result.devMailbox && result.devLink && (
            <div className="flex flex-col gap-1.5 border-t border-border pt-3">
              <span className="font-mono text-2xs uppercase tracking-[0.08em] text-highlight-ink">
                Dev mailbox — not sent by email
              </span>
              <a
                href={result.devLink}
                className="break-all font-mono text-2xs text-accent underline underline-offset-2 hover:text-accent-hover"
              >
                {result.devLink}
              </a>
            </div>
          )}
        </div>
      )}
    </form>
  );
}

export default LoginForm;
