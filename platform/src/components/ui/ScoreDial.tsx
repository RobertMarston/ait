"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "./motion";

const SWEEP = 0.5; // dial arc sweep 0→value, 500ms once (motion.md M3)

export interface ScoreDialProps {
  /** 0–100. Pass null/undefined for the idle state ("—", empty track). */
  value?: number | null;
  max?: number;
  /** Delta vs previous attempt, e.g. 14 → "▲ +14". Fades in after the sweep. */
  delta?: number;
  size?: number;
  label?: string;
  /**
   * Delay (seconds) before the arc sweep starts. Lets the dial lead a larger
   * reveal cascade. Ignored under reduced motion. Default 0.
   */
  revealDelay?: number;
  /**
   * Fired once the sweep + delta have landed (motion.md M3). Lets a sibling —
   * e.g. the engine-rendered coaching text — choreograph itself to land last
   * *without* the drill engine needing to know the dial's internal timing.
   */
  onRevealComplete?: () => void;
  className?: string;
}

// Band colors (tokens) — coaching, not alarming. <50 amber ink, 50–79 accent, 80+ success.
function bandVar(pct: number): string {
  if (pct >= 80) return "var(--success)";
  if (pct >= 50) return "var(--accent)";
  return "var(--highlight-ink)";
}

export function ScoreDial({
  value,
  max = 100,
  delta,
  size = 132,
  label = "Prompt Quality Score",
  revealDelay = 0,
  onRevealComplete,
  className,
}: ScoreDialProps) {
  const reduce = useReducedMotion();
  const gradId = useId();
  const idle = value == null;
  const pct = idle ? 0 : Math.max(0, Math.min(100, (value / max) * 100));

  const stroke = 10;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const targetOffset = c * (1 - pct / 100);

  const hasDelta = !idle && typeof delta === "number" && delta !== 0;
  const handleRevealComplete = () => onRevealComplete?.();

  return (
    <div
      className={cn("relative inline-flex flex-col items-center", className)}
      role="meter"
      aria-label={label}
      aria-valuenow={idle ? undefined : Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuetext={idle ? "Not yet scored" : `${Math.round(value)} out of ${max}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--surface-sunken)"
          strokeWidth={stroke}
        />
        {/* Arc */}
        {!idle && (
          <motion.circle
            key={`${gradId}-${Math.round(pct)}`}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={bandVar(pct)}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: reduce ? targetOffset : c }}
            animate={{ strokeDashoffset: targetOffset }}
            transition={{
              duration: reduce ? 0 : SWEEP,
              delay: reduce ? 0 : revealDelay,
              ease: EASE.emphasized,
            }}
            onAnimationComplete={hasDelta ? undefined : handleRevealComplete}
          />
        )}
      </svg>

      {/* Center numeral (primary channel, always) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold leading-none text-ink tabular-nums">
          {idle ? "—" : Math.round(value)}
        </span>
        {!idle && (
          <span className="font-mono text-2xs text-ink-muted">/{max}</span>
        )}
      </div>

      {/* Delta badge — fades in after the sweep. */}
      {hasDelta && (
        <motion.span
          initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : DUR.base,
            delay: reduce ? 0 : revealDelay + SWEEP,
          }}
          onAnimationComplete={handleRevealComplete}
          className={cn(
            "mt-2 inline-flex items-center gap-1 rounded-pill px-2 py-0.5 font-mono text-2xs",
            delta > 0 ? "text-success" : "text-ink-muted",
          )}
        >
          {delta > 0 ? "▲" : "▼"} {delta > 0 ? `+${delta}` : delta}
        </motion.span>
      )}
    </div>
  );
}

export default ScoreDial;
