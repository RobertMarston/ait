"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/components/ui/motion";
import { useProgress } from "@/lib/progress/ProgressProvider";

interface Point {
  x: number;
  y: number;
}
interface Chip {
  id: number;
  amount: number;
  from: Point;
  to: Point;
}

/**
 * M2 — the traveling "+XP" chip. Watches the learner's earned-XP total (the
 * single source of truth every award funnels through, so no engine hook is
 * needed) and, on any gain, floats a `+N XP` chip from the work column up to the
 * header XP meter. The source→header travel teaches the causal link "this action
 * fills that bar" (endowed progress made visceral); the header numerals + bar
 * then settle on their own (CountUp odometer + ProgressBar emphasized settle).
 *
 * Reduced motion: the chip appears statically near the meter for 1.5s then hides
 * (opacity only) — no travel — per the spec's required fallback.
 */
export function XpGainFx() {
  const { state } = useProgress();
  const reduce = useReducedMotion();
  const prev = useRef(state.earnedXp);
  const nextId = useRef(0);
  const [chips, setChips] = useState<Chip[]>([]);

  useEffect(() => {
    const before = prev.current;
    const now = state.earnedXp;
    prev.current = now;
    if (now <= before) return; // reset / no gain — nothing to fly

    const amount = now - before;
    const meter = document.querySelector("[data-xp-meter]");
    if (!meter) return;

    const tr = meter.getBoundingClientRect();
    const to: Point = {
      x: tr.left + Math.min(tr.width * 0.5, 120),
      y: tr.top + tr.height / 2,
    };

    const main = document.querySelector("main");
    const from: Point = main
      ? (() => {
          const mr = main.getBoundingClientRect();
          return {
            x: mr.left + mr.width / 2,
            y: mr.top + Math.min(mr.height * 0.35, 240),
          };
        })()
      : { x: to.x, y: to.y + 200 };

    const id = nextId.current++;
    setChips((c) => [...c, { id, amount, from, to }]);
    const ttl = reduce ? 1500 : 950;
    const timer = setTimeout(
      () => setChips((c) => c.filter((x) => x.id !== id)),
      ttl,
    );
    return () => clearTimeout(timer);
  }, [state.earnedXp, reduce]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40" aria-hidden>
      <AnimatePresence>
        {chips.map((chip) => {
          const cls =
            "absolute whitespace-nowrap rounded-pill border border-xp bg-surface px-2 py-0.5 font-mono text-2xs font-medium text-xp shadow-elev-2";
          if (reduce) {
            return (
              <motion.span
                key={chip.id}
                className={cls}
                style={{ left: chip.to.x - 24, top: chip.to.y + 14 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                +{chip.amount} XP
              </motion.span>
            );
          }
          return (
            <motion.span
              key={chip.id}
              className={cls}
              style={{ left: 0, top: 0, willChange: "transform" }}
              initial={{ x: chip.from.x - 24, y: chip.from.y, opacity: 0, scale: 0.9 }}
              animate={{
                x: chip.to.x - 24,
                y: chip.to.y,
                opacity: [0, 1, 1, 0],
                scale: 1,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.75,
                ease: EASE.emphasized,
                times: [0, 0.18, 0.7, 1],
              }}
            >
              +{chip.amount} XP
            </motion.span>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export default XpGainFx;
