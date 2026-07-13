"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "./motion";

export type ProgressTone = "accent" | "xp" | "success";
export type ProgressSize = "sm" | "lg";

export interface ProgressBarProps {
  value: number;
  max?: number;
  /** Bar height: sm = 8px (default), lg = 12px (header / build hero). */
  size?: ProgressSize;
  tone?: ProgressTone;
  /**
   * Endowed-progress seed: minimum visible fill % so an early bar never reads as
   * empty (tracks, levels, team stage). aria-valuenow still reports the true value.
   */
  seedFill?: number;
  /** Accessible name (required for a meaningful bar). */
  label: string;
  /** Visible value text alongside the bar, e.g. "1,840 / 2,200" or "62%". */
  valueLabel?: ReactNode;
  /**
   * Delay (seconds) before the fill animates — used to stagger a group of bars
   * left→right in a reveal cascade (motion.md M3: 60ms stagger). Ignored under
   * reduced motion. Default 0.
   */
  revealDelay?: number;
  className?: string;
}

const toneFill: Record<ProgressTone, string> = {
  accent: "bg-accent",
  xp: "bg-xp",
  success: "bg-success",
};

export function ProgressBar({
  value,
  max = 100,
  size = "sm",
  tone = "accent",
  seedFill = 0,
  label,
  valueLabel,
  revealDelay = 0,
  className,
}: ProgressBarProps) {
  const reduce = useReducedMotion();
  const safeMax = max <= 0 ? 1 : max;
  const pct = Math.max(0, Math.min(100, (value / safeMax) * 100));
  const shown = Math.max(pct, seedFill);

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={Math.round(safeMax)}
        className={cn(
          "w-full overflow-hidden rounded-pill bg-surface-sunken",
          size === "lg" ? "h-3" : "h-2",
        )}
      >
        <motion.div
          className={cn("h-full rounded-pill", toneFill[tone])}
          initial={false}
          animate={{ width: `${shown}%` }}
          transition={{
            duration: reduce ? 0 : DUR.slow,
            delay: reduce ? 0 : revealDelay,
            // Emphasized easing = one critically-damped settle (no bounce),
            // the "beam settling, not a rubber ball" of motion.md M2/M7.
            ease: EASE.emphasized,
          }}
        />
      </div>
      {valueLabel != null && (
        <span className="font-mono text-2xs text-ink-subtle tabular-nums">
          {valueLabel}
        </span>
      )}
    </div>
  );
}

export default ProgressBar;
