"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { Button, ToastProvider } from "@/components/ui";
import { ProgressProvider } from "@/lib/progress/ProgressProvider";
import { getProgressStore } from "@/lib/progress";

/**
 * The manager route frame. Provides the same Progress + Toast context the learner
 * app uses — so the "You" row and the build echo read live progression — around
 * the single team-progress screen. The manager header lives in the screen itself
 * (it carries the data-dependent controls), so this frame is just providers, the
 * page column, and a slim footer with a route back to training.
 *
 * Un-gated for the demo; production would role-gate this route via the auth seam.
 */
export function ManagerFrame({ children }: { children: ReactNode }) {
  return (
    <ProgressProvider>
      <ToastProvider>
        <div className="flex min-h-full flex-col">
          {children}

          <footer className="mt-auto border-t border-border bg-surface">
            <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-ink-subtle">
              <span>
                Scaffold — manager view (demo mode). Cohort figures are seeded
                demo data; a role-gated D1 read replaces them in production.
              </span>
              <div className="flex items-center gap-4">
                <Link
                  href="/"
                  className="rounded-sm text-ink-subtle underline decoration-border-strong underline-offset-2 hover:text-ink"
                >
                  Back to training
                </Link>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => getProgressStore().reset()}
                >
                  Reset demo
                </Button>
              </div>
            </div>
          </footer>
        </div>
      </ToastProvider>
    </ProgressProvider>
  );
}

export default ManagerFrame;
