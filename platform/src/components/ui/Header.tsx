"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { CountUp } from "./CountUp";
import { ProgressBar } from "./ProgressBar";
import { StreakChip } from "./StreakChip";
import { ThemeToggle } from "./ThemeToggle";

export interface HeaderProps {
  /** Tenant-swappable logo slot. Defaults to the Scaffold wordmark. */
  logo?: ReactNode;
  /** Current track name, rendered in the mono annotation voice. */
  trackLabel?: string;
  level?: number;
  xp?: { value: number; max: number };
  streak?: { days: number; todayLabel?: ReactNode };
  /** Account menu / avatar slot. */
  accountMenu?: ReactNode;
  className?: string;
}

function DefaultLogo() {
  return (
    <span className="flex items-center gap-2">
      <span aria-hidden className="text-lg text-accent">
        ▚
      </span>
      <span className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-ink">
        Scaffold
      </span>
    </span>
  );
}

/**
 * Persistent app bar / XP header. Sticky, --surface with a bottom hairline.
 * Composes ProgressBar (#3), StreakChip (#5) and ThemeToggle. All chrome is
 * quiet so the work stays loudest; every control keeps its focus ring.
 */
export function Header({
  logo,
  trackLabel,
  level,
  xp,
  streak,
  accountMenu,
  className,
}: HeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full border-b border-border bg-surface",
        className,
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        {/* Left: logo + track */}
        <div className="flex items-center gap-4">
          {logo ?? <DefaultLogo />}
          {trackLabel && (
            <span className="hidden items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-ink-subtle sm:flex">
              <span aria-hidden className="text-accent">
                ●
              </span>
              {trackLabel} track
            </span>
          )}
        </div>

        {/* Center: level + XP bar. Marked as the XP meter so the traveling
            "+XP" chip (M2) knows where to land — source → header. */}
        {xp && (
          <div
            data-xp-meter
            className="flex min-w-48 flex-1 items-center gap-3"
          >
            {typeof level === "number" && (
              <span className="shrink-0 font-mono text-sm font-medium text-ink">
                Lv.{level}
              </span>
            )}
            <ProgressBar
              className="flex-1"
              tone="xp"
              label="XP to next level"
              value={xp.value}
              max={xp.max}
              seedFill={4}
              valueLabel={
                <span className="tabular-nums">
                  <CountUp value={xp.value} /> / {xp.max.toLocaleString()} XP
                </span>
              }
            />
          </div>
        )}

        {/* Right: streak + theme + account */}
        <div className="ml-auto flex items-center gap-2">
          {streak && (
            <StreakChip days={streak.days} todayLabel={streak.todayLabel} />
          )}
          <ThemeToggle />
          {accountMenu}
        </div>
      </div>
    </header>
  );
}

export default Header;
