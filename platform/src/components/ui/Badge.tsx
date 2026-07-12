"use client";

import { useId, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "./motion";
import { LockIcon } from "./Icons";

export type BadgeState = "earned" | "locked" | "just-earned";
export type BadgeTone = "accent" | "xp";

export interface BadgeProps {
  name: string;
  /** How it was earned — shown in the tooltip. */
  detail?: ReactNode;
  /** Centered glyph (an icon). Locked state overrides with a padlock. */
  glyph?: ReactNode;
  state?: BadgeState;
  tone?: BadgeTone;
  className?: string;
}

/**
 * Achievement / completion mark. Locked reads as "not yet," never "denied" —
 * no --danger, no crack. `just-earned` plays a one-time settle (600ms), static
 * under reduced motion.
 */
export function Badge({
  name,
  detail,
  glyph,
  state = "earned",
  tone = "accent",
  className,
}: BadgeProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const tipId = useId();
  const locked = state === "locked";
  const justEarned = state === "just-earned";

  const glyphColor = locked
    ? "text-ink-disabled"
    : tone === "xp"
      ? "text-xp"
      : "text-accent";

  return (
    <span className={cn("relative inline-flex", className)}>
      <motion.button
        type="button"
        aria-label={name}
        aria-describedby={open ? tipId : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        initial={
          justEarned && !reduce
            ? { scale: 0.8, y: -6, opacity: 0 }
            : false
        }
        animate={justEarned ? { scale: 1, y: 0, opacity: 1 } : undefined}
        transition={{ duration: reduce ? 0 : DUR.celebrate, ease: EASE.emphasized }}
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-md border bg-surface",
          "cursor-pointer",
          locked ? "border-ink-disabled/60" : "border-border shadow-elev-1",
          glyphColor,
        )}
      >
        {locked ? <LockIcon size={22} /> : (glyph ?? <span className="text-lg">★</span>)}
      </motion.button>

      {open && (
        <span
          role="tooltip"
          id={tipId}
          className={cn(
            "absolute left-1/2 top-full z-20 mt-2 w-max max-w-56 -translate-x-1/2",
            "rounded-md border border-border bg-surface px-3 py-2 text-xs shadow-elev-3",
          )}
        >
          <span className="block font-semibold text-ink">{name}</span>
          {detail && <span className="mt-0.5 block text-ink-muted">{detail}</span>}
          {locked && !detail && (
            <span className="mt-0.5 block text-ink-muted">Not yet earned</span>
          )}
        </span>
      )}
    </span>
  );
}

export default Badge;
