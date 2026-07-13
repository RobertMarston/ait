"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "./motion";

export interface BlueprintStampProps {
  /** Headline stamped in the ring. Default "MODULE COMPLETE". */
  label?: string;
  /** XP earned, rendered as "· +120 XP" in the ring. */
  xp?: number;
  /** Element the stamp shrinks *into* on exit (the completed node / badge). */
  targetRef?: RefObject<HTMLElement | null>;
  /** Called once the whole sequence (in → hold → out) has finished. */
  onDone?: () => void;
  size?: number;
  className?: string;
}

type Phase = "in" | "hold" | "out" | "done";

/**
 * Blueprint completion stamp (motion.md M5). A circular technical-drawing stamp
 * (double ring, mono ALL-CAPS text, a hand-stamp 8° tilt) scales 1.15→1.0 with
 * one settle + fades in over 400ms, holds 1.2s, then shrinks toward `targetRef`
 * (the node it completed) over 300ms; a paper-tone ripple ring expands once
 * behind it. The engineering world's own celebration artifact — a drawing getting
 * stamped APPROVED — instead of confetti.
 *
 * Reduced motion: appears at final size/position (opacity only, ≤100ms), no
 * ripple, no travel; holds then hides on a timer. The `aria-live` text carries
 * the event regardless.
 */
export function BlueprintStamp({
  label = "MODULE COMPLETE",
  xp,
  targetRef,
  onDone,
  size = 176,
  className,
}: BlueprintStampProps) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("in");
  const [travel, setTravel] = useState({ x: 0, y: 0 });
  const selfRef = useRef<HTMLDivElement>(null);
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  // Drive the phase machine on timers so both reduced + full paths share it.
  useEffect(() => {
    const timers: Array<ReturnType<typeof setTimeout>> = [];
    const holdMs = 1200;
    const inMs = reduce ? 100 : DUR.celebrate * 1000 - 200; // 400ms full

    timers.push(setTimeout(() => setPhase("hold"), inMs));
    timers.push(
      setTimeout(() => {
        // Compute the vector from stamp center to the target node center so the
        // stamp visibly shrinks *into* the node that was just completed.
        if (!reduce && targetRef?.current && selfRef.current) {
          const t = targetRef.current.getBoundingClientRect();
          const s = selfRef.current.getBoundingClientRect();
          setTravel({
            x: t.left + t.width / 2 - (s.left + s.width / 2),
            y: t.top + t.height / 2 - (s.top + s.height / 2),
          });
        }
        setPhase("out");
      }, inMs + holdMs),
    );
    timers.push(
      setTimeout(
        () => {
          setPhase("done");
          onDoneRef.current?.();
        },
        inMs + holdMs + (reduce ? 100 : 300),
      ),
    );

    return () => timers.forEach(clearTimeout);
  }, [reduce, targetRef]);

  if (phase === "done") return null;

  const ink = "var(--highlight-strong)";
  const ring = size / 2 - 4;
  const inner = size / 2 - 16;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-50 flex items-center justify-center",
        className,
      )}
      aria-hidden={false}
    >
      {/* aria-live equivalent of the celebratory beat (design-system §7). */}
      <span aria-live="polite" className="sr-only">
        {label}
        {typeof xp === "number" ? `, plus ${xp} XP` : ""}
      </span>

      <div ref={selfRef} className="relative flex items-center justify-center">
        {/* Paper-tone ripple ring — expands once behind the stamp. */}
        {!reduce && phase !== "out" && (
          <motion.span
            aria-hidden
            className="absolute rounded-full border-2"
            style={{ width: size, height: size, borderColor: "var(--border-strong)" }}
            initial={{ scale: 0.7, opacity: 0.55 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: DUR.celebrate, ease: EASE.standard }}
          />
        )}

        {/* The stamp itself. */}
        <motion.div
          aria-hidden
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.15, rotate: 8 }
          }
          animate={
            phase === "out"
              ? reduce
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.18, rotate: 8, x: travel.x, y: travel.y }
              : reduce
                ? { opacity: 1, rotate: 8 }
                : { opacity: 1, scale: 1, rotate: 8 }
          }
          transition={{
            duration: reduce
              ? 0.1
              : phase === "out"
                ? 0.3
                : DUR.celebrate - 0.2,
            ease: phase === "out" ? EASE.in : EASE.emphasized,
          }}
          style={{ width: size, height: size, color: ink }}
        >
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            fill="none"
          >
            <circle cx={size / 2} cy={size / 2} r={ring} stroke={ink} strokeWidth="2.5" />
            <circle cx={size / 2} cy={size / 2} r={inner} stroke={ink} strokeWidth="1" />
            <text
              x={size / 2}
              y={size / 2 - 8}
              textAnchor="middle"
              className="font-mono"
              style={{
                fill: ink,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
              }}
            >
              {label.split(" ")[0]}
            </text>
            <text
              x={size / 2}
              y={size / 2 + 12}
              textAnchor="middle"
              className="font-mono"
              style={{
                fill: ink,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
              }}
            >
              {label.split(" ").slice(1).join(" ")}
            </text>
            {typeof xp === "number" && (
              <text
                x={size / 2}
                y={size / 2 + 34}
                textAnchor="middle"
                className="font-mono"
                style={{ fill: ink, fontSize: 12, letterSpacing: "0.1em" }}
              >
                · +{xp} XP ·
              </text>
            )}
          </svg>
        </motion.div>
      </div>
    </div>
  );
}

export default BlueprintStamp;
