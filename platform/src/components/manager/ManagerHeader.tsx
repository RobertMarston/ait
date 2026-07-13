"use client";

import Link from "next/link";
import { Button, ThemeToggle } from "@/components/ui";

export type TimeRange = "week" | "fortnight" | "all";

export const TIME_RANGES: { value: TimeRange; label: string }[] = [
  { value: "week", label: "This week" },
  { value: "fortnight", label: "Last 2 weeks" },
  { value: "all", label: "All time" },
];

export interface ManagerHeaderProps {
  teamName: string;
  timeRange: TimeRange;
  onTimeRangeChange: (value: TimeRange) => void;
  onExportCsv: () => void;
}

/**
 * Manager app bar (manager-ui.md band 0). Same chrome grammar as the learner
 * Header — sticky, `--surface` with a bottom hairline, mono wordmark, the shared
 * ThemeToggle — but re-titled for the manager and carrying the only two real
 * controls the spec allows: a time-range selector and CSV export.
 *
 * The manager surface is intentionally un-gated for the demo. In production it
 * would sit behind a role check via the auth seam (`getSession().user.role`),
 * exactly as the learner routes read the session today.
 */
export function ManagerHeader({
  teamName,
  timeRange,
  onTimeRangeChange,
  onExportCsv,
}: ManagerHeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-surface">
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        {/* Left: wordmark + MANAGER tag + team */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-sm"
            aria-label="Scaffold home"
          >
            <span aria-hidden className="text-lg text-accent">
              ▚
            </span>
            <span className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-ink">
              Scaffold
            </span>
          </Link>
          <span className="rounded-pill border border-border-strong px-2 py-0.5 font-mono text-2xs uppercase tracking-[0.12em] text-ink-muted">
            Manager
          </span>
          <span className="hidden items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink-subtle sm:flex">
            <span aria-hidden className="text-accent">
              ●
            </span>
            {teamName}
          </span>
        </div>

        {/* Right: the two controls + theme toggle */}
        <div className="ml-auto flex items-center gap-2">
          <label className="flex items-center gap-2">
            <span className="sr-only">Time range</span>
            <select
              value={timeRange}
              onChange={(e) => onTimeRangeChange(e.target.value as TimeRange)}
              className="min-h-11 cursor-pointer rounded-md border border-border-strong bg-surface-sunken px-3 py-1.5 font-mono text-xs text-ink focus-visible:outline-none"
            >
              {TIME_RANGES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </label>
          <Button
            variant="secondary"
            size="sm"
            onClick={onExportCsv}
            leftIcon={
              <span aria-hidden className="text-sm leading-none">
                ⤓
              </span>
            }
          >
            Export CSV
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export default ManagerHeader;
