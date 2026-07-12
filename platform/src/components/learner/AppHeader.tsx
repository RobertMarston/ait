"use client";

import Link from "next/link";
import { Header } from "@/components/ui";
import { useProgress } from "@/lib/progress/ProgressProvider";

/**
 * The persistent XP/progress header (learner-ui.md §6), wired to live
 * progression: level + XP-to-next bar, the non-punitive presence chip, theme
 * toggle. The logo links home so the frame is navigable from any screen.
 */
export function AppHeader({
  userName,
  trackLabel = "Foundations",
}: {
  userName: string;
  trackLabel?: string;
}) {
  const { state, level } = useProgress();

  return (
    <Header
      logo={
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
      }
      trackLabel={trackLabel}
      level={level.level}
      xp={{ value: level.value, max: level.xpMax }}
      streak={{
        days: state.streak.activeDays,
        todayLabel: `+${state.today.xp} today`,
      }}
      accountMenu={
        <span className="hidden font-mono text-2xs text-ink-subtle sm:inline">
          {userName}
        </span>
      }
    />
  );
}

export default AppHeader;
