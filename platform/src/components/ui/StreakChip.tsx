"use client";

import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { FlameIcon } from "./Icons";

export interface StreakChipProps {
  /** Days the learner has shown up (the presence tally). */
  days: number;
  /** Optional today's gain, e.g. "+3 today". */
  todayLabel?: ReactNode;
  /** Tooltip copy. Defaults to a presence-framed message. */
  tooltip?: ReactNode;
  className?: string;
}

/**
 * Presence chip — rewards showing up. There is deliberately NO broken/lost/red
 * state: a missed day simply shows the current tally, never a shaming zero.
 * (Non-punitive streak, explicit stakeholder requirement.)
 */
export function StreakChip({
  days,
  todayLabel,
  tooltip,
  className,
}: StreakChipProps) {
  const [open, setOpen] = useState(false);
  const tipId = useId();
  const tip = tooltip ?? `You've shown up ${days} of the last 7 days`;

  return (
    <span className={cn("relative inline-flex", className)}>
      <button
        type="button"
        aria-describedby={open ? tipId : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className={cn(
          "inline-flex min-h-11 items-center gap-2 rounded-pill bg-surface-sunken px-3 py-1.5",
          "cursor-default font-mono text-xs text-ink",
        )}
      >
        <FlameIcon size={16} className="text-highlight" />
        <span>
          present {days} {days === 1 ? "day" : "days"}
          {todayLabel != null && (
            <>
              {" · "}
              <span className="text-ink-muted">{todayLabel}</span>
            </>
          )}
        </span>
      </button>

      {open && (
        <span
          role="tooltip"
          id={tipId}
          className={cn(
            "absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap",
            "rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-ink shadow-elev-3",
          )}
        >
          {tip}
        </span>
      )}
    </span>
  );
}

export default StreakChip;
