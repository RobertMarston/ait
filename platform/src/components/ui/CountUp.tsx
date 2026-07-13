"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "./motion";

export interface CountUpProps {
  /** The value to display. When it changes, the numeral counts up to it. */
  value: number;
  /** Count-up duration (seconds). Defaults to --motion-slow (0.32s). */
  duration?: number;
  /** Delay before the count starts (seconds) — lets the eye travel first (M2). */
  delay?: number;
  /** Locale-format the integer (thousands separators). Default true. */
  format?: boolean;
  className?: string;
}

/**
 * Odometer-style count-up numeral (motion.md M2 / M8 shared primitive). On a
 * value change the displayed integer animates from its previous value to the new
 * one over `--motion-slow` with `--ease-emphasized`, reading as an odometer
 * settling on its figure. Under reduced motion it snaps to the final value.
 *
 * Renders `tabular-nums` so digits don't reflow as they roll.
 */
export function CountUp({
  value,
  duration = DUR.slow,
  delay = 0,
  format = true,
  className,
}: CountUpProps) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    const from = prev.current;
    const to = value;
    prev.current = to;

    if (reduce || from === to) {
      setDisplay(to);
      return;
    }

    const controls: AnimationPlaybackControls = animate(from, to, {
      duration,
      delay,
      ease: EASE.emphasized,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [value, duration, delay, reduce]);

  return (
    <span className={cn("tabular-nums", className)}>
      {format ? Math.round(display).toLocaleString() : Math.round(display)}
    </span>
  );
}

export default CountUp;
