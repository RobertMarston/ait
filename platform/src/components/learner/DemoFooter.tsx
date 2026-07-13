"use client";

import Link from "next/link";
import { Button } from "@/components/ui";
import { getProgressStore } from "@/lib/progress";

/**
 * Footer with a "Reset demo" affordance. The stakeholder re-demos repeatedly;
 * this clears personal progress back to the seeded baseline (team mid-build,
 * presence tally intact) without a page reload — the store notifies every
 * subscriber, so the header, path and team panel all snap back live.
 */
export function DemoFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-ink-subtle">
        <span>
          Scaffold — demo mode (mock AI + mock auth). No network or API key
          required.
        </span>
        <div className="flex items-center gap-4">
          <Link
            href="/manage"
            className="rounded-sm text-ink-subtle underline decoration-border-strong underline-offset-2 hover:text-ink"
          >
            Manager view
          </Link>
          <Link
            href="/styleguide"
            className="rounded-sm text-ink-subtle underline decoration-border-strong underline-offset-2 hover:text-ink"
          >
            Style guide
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
  );
}

export default DemoFooter;
