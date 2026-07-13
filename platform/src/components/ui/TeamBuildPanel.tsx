"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "./motion";
import { CardLabel } from "./Card";
import { ProgressBar } from "./ProgressBar";
import { useAmbientMotion } from "./useAmbientMotion";

export const BUILD_STAGES = [
  "Quiet site",
  "Groundworks",
  "Falsework",
  "Deck",
  "Superstructure",
  "Fit-out",
  "Opened",
] as const;

export interface TeamBuildPanelProps {
  /** Structure name, e.g. "Kingsway Bridge". */
  name: string;
  /** Current stage 0–6. 0 is the idle "quiet site". */
  stage: number;
  /** % toward the next stage (collective) — shown partway, never reset to 0. */
  progressToNext: number;
  teamXp: { value: number; max: number };
  todayGain?: ReactNode;
  /** This learner's slice of today's gain, surfaced beneath the team total. */
  yourContribution?: ReactNode;
  /** Fired when `stage` increases — parent can raise a celebrate toast. */
  onStageUp?: (stage: number) => void;
  className?: string;
}

/** A layer that settles into place (beam-settle) on mount; opacity-only under reduced motion. */
function Layer({
  show,
  reduce,
  children,
}: {
  show: boolean;
  reduce: boolean | null;
  children: ReactNode;
}) {
  if (!show) return null;
  return (
    <motion.g
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.1 : DUR.celebrate, ease: EASE.emphasized }}
    >
      {children}
    </motion.g>
  );
}

const PIERS = [50, 110, 170, 230];

/**
 * M4 layer 2 — blueprint grid drift. A faint 12px grid pans diagonally by
 * exactly one cell over 60s so the loop is seamless (the "living drawing" feel).
 * Only mounted when ambient motion is allowed; drifts only while active.
 */
const GRID = 12;
function GridDrift({ active }: { active: boolean }) {
  const v: number[] = [];
  for (let x = -GRID; x <= 312; x += GRID) v.push(x);
  const h: number[] = [];
  for (let y = -GRID; y <= 192; y += GRID) h.push(y);
  return (
    <motion.g
      aria-hidden
      stroke="var(--accent)"
      strokeWidth="0.5"
      style={{ opacity: 0.08 }}
      animate={active ? { x: [0, GRID], y: [0, GRID] } : { x: 0, y: 0 }}
      transition={
        active
          ? { duration: 60, ease: "linear", repeat: Infinity }
          : { duration: 0.3 }
      }
    >
      {v.map((x) => (
        <line key={`v${x}`} x1={x} y1="-12" x2={x} y2="192" />
      ))}
      {h.map((y) => (
        <line key={`h${y}`} x1="-12" y1={y} x2="312" y2={y} />
      ))}
    </motion.g>
  );
}

/**
 * M4 layer 3 — survey glint. Every 45–90s (randomized) a single 300ms specular
 * sweep (gold, "catching light") crosses a built element. Only scheduled while
 * ambient motion is active; the timer is torn down when it pauses.
 */
function Glint({ active }: { active: boolean }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!active) return;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      const delay = 45000 + Math.random() * 45000;
      t = setTimeout(() => {
        setTick((n) => n + 1);
        loop();
      }, delay);
    };
    loop();
    return () => clearTimeout(t);
  }, [active]);

  if (!active || tick === 0) return null;
  return (
    <motion.line
      key={tick}
      x1="-8"
      y1="118"
      x2="8"
      y2="98"
      stroke="var(--xp)"
      strokeWidth="2.5"
      strokeLinecap="round"
      initial={{ x: 40, opacity: 0 }}
      animate={{ x: 250, opacity: [0, 0.5, 0] }}
      transition={{ duration: 0.3, ease: "linear" }}
    />
  );
}

export function TeamBuildPanel({
  name,
  stage,
  progressToNext,
  teamXp,
  todayGain,
  yourContribution,
  onStageUp,
  className,
}: TeamBuildPanelProps) {
  const reduce = useReducedMotion();
  // Ambient loops run only in the build panel, only when idle: paused while any
  // text input is focused (resumes ~3s after blur), stopped at stage 6 "Opened"
  // (the site is finished), never under reduced motion (motion.md M4).
  const ambient = useAmbientMotion(stage < 6);
  const prevStage = useRef(stage);
  const stageName = BUILD_STAGES[Math.max(0, Math.min(6, stage))];
  const summary = `${name}, stage ${stage} of 6, ${stageName}, team ${Math.round(
    progressToNext,
  )}% to next stage`;

  useEffect(() => {
    if (stage > prevStage.current) onStageUp?.(stage);
    prevStage.current = stage;
  }, [stage, onStageUp]);

  return (
    <section
      className={cn(
        "flex w-full max-w-sm flex-col gap-4 rounded-lg border border-border bg-surface p-6 shadow-elev-1",
        className,
      )}
      aria-label={summary}
    >
      <div className="flex flex-col gap-1">
        <CardLabel>Team build</CardLabel>
        <p className="text-md font-semibold text-ink">&ldquo;{name}&rdquo;</p>
      </div>

      {/* The build — layered SVG primitives. Decorative-augmenting; all info
          below also exists as text, so screen-reader users lose nothing. */}
      <div className="overflow-hidden rounded-md bg-surface-sunken">
        <svg
          viewBox="0 0 300 180"
          className="h-auto w-full"
          role="img"
          aria-hidden
        >
          {/* M4 layer 2: drifting blueprint grid (behind everything). Removed
              entirely under reduced motion. */}
          {!reduce && <GridDrift active={ambient} />}

          {/* Ground line — always present */}
          <line x1="10" y1="150" x2="290" y2="150" stroke="var(--border-strong)" strokeWidth="2" />

          {/* Stage 0: quiet site — stakes, folded plan, one idle pole */}
          {stage === 0 && (
            <motion.g
              animate={reduce ? undefined : { x: [0, 1.2, 0, -1.2, 0] }}
              transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <line x1="40" y1="150" x2="40" y2="135" stroke="var(--ink-subtle)" strokeWidth="2" />
              <path d="M40 135 l8 3 -8 3 z" fill="var(--highlight)" />
              <line x1="260" y1="150" x2="260" y2="138" stroke="var(--ink-subtle)" strokeWidth="2" />
              <rect x="120" y="140" width="26" height="8" rx="1" fill="var(--border)" stroke="var(--ink-subtle)" />
              <line x1="150" y1="150" x2="150" y2="120" stroke="var(--ink-subtle)" strokeWidth="2" strokeDasharray="3 3" />
            </motion.g>
          )}

          {/* Stage 1: piers */}
          <Layer show={stage >= 1} reduce={reduce}>
            {PIERS.map((x) => (
              <rect key={x} x={x} y="120" width="14" height="30" rx="1" fill="var(--ink-muted)" />
            ))}
          </Layer>

          {/* Stage 2: falsework — scaffold poles + diagonal braces */}
          <Layer show={stage >= 2} reduce={reduce}>
            <motion.g
              animate={reduce ? undefined : { x: [0, 0.8, 0, -0.8, 0] }}
              transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              {PIERS.map((x) => (
                <g key={x} stroke="var(--ink-subtle)" strokeWidth="1.5">
                  <line x1={x + 2} y1="120" x2={x + 2} y2="95" />
                  <line x1={x + 12} y1="120" x2={x + 12} y2="95" />
                  <line x1={x + 2} y1="120" x2={x + 12} y2="95" />
                  <line x1={x + 12} y1="120" x2={x + 2} y2="95" />
                </g>
              ))}
            </motion.g>
          </Layer>

          {/* Stage 3: deck */}
          <Layer show={stage >= 3} reduce={reduce}>
            <rect x="44" y="108" width="200" height="8" rx="1" fill="var(--accent)" />
          </Layer>

          {/* Stage 4: superstructure — towers + cabling */}
          <Layer show={stage >= 4} reduce={reduce}>
            {[90, 210].map((x) => (
              <line key={x} x1={x} y1="108" x2={x} y2="55" stroke="var(--ink-muted)" strokeWidth="3" />
            ))}
            <path d="M90 55 L44 108 M90 55 L150 108 M210 55 L150 108 M210 55 L244 108" stroke="var(--accent)" strokeWidth="1.25" fill="none" />
          </Layer>

          {/* Stage 5: fit-out — railings + lamp posts */}
          <Layer show={stage >= 5} reduce={reduce}>
            <line x1="44" y1="104" x2="244" y2="104" stroke="var(--ink-subtle)" strokeWidth="1.5" />
            {[70, 130, 190, 236].map((x) => (
              <g key={x}>
                <line x1={x} y1="108" x2={x} y2="98" stroke="var(--ink-subtle)" strokeWidth="1.5" />
                <circle cx={x} cy="97" r="1.8" fill="var(--xp)" />
              </g>
            ))}
          </Layer>

          {/* Crane — on site during build (1–5), departs at "Opened".
              M4 layer 1 (revised per stakeholder review 2026-07-12): the crane
              STRUCTURE is fully static — the whole-structure slew read as the
              crane tilting/broken. Instead the hoist chain + hook swing as a
              gentle pendulum (±2.5° over 8s, eased turnarounds so it reads as
              weight settling, not ticking), pivoting exactly at the jib
              attachment point (225,45) so the rotation can never read as the
              structure moving. Static under reduced motion / while paused. */}
          {stage >= 1 && stage <= 5 && (
            <g stroke="var(--highlight-strong)" strokeWidth="2" fill="none">
              {/* Static structure: mast + jib. Never animates. */}
              <line x1="270" y1="150" x2="270" y2="40" />
              <line x1="270" y1="45" x2="215" y2="45" />
              {/* Chain + hook pendulum — origin is the jib attachment (225,45).
                  A ~1px vertical drift makes the sway read as hanging weight. */}
              <motion.g
                stroke="var(--ink-subtle)"
                strokeWidth="1"
                style={{ transformBox: "view-box", transformOrigin: "225px 45px" }}
                animate={
                  ambient
                    ? { rotate: [0, 2.5, 0, -2.5, 0], y: [0, 1, 0, 1, 0] }
                    : { rotate: 0, y: 0 }
                }
                transition={
                  ambient
                    ? { duration: 8, ease: "easeInOut", repeat: Infinity }
                    : { duration: 0.3 }
                }
              >
                <line x1="225" y1="45" x2="225" y2="58" />
                {/* Hook — a small open curve at the chain's end. */}
                <path d="M225 58 c0 3.5 -4 3.5 -4 0" />
              </motion.g>
            </g>
          )}

          {/* M4 layer 3: survey glint. */}
          {!reduce && <Glint active={ambient} />}

          {/* Stage 6: opened — pennant + lights */}
          <Layer show={stage >= 6} reduce={reduce}>
            <line x1="150" y1="108" x2="150" y2="40" stroke="var(--ink-muted)" strokeWidth="2" />
            <path d="M150 40 l16 5 -16 5 z" fill="var(--highlight)" />
            {[70, 110, 150, 190, 230].map((x) => (
              <circle key={x} cx={x} cy="100" r="2" fill="var(--xp)" />
            ))}
          </Layer>
        </svg>
      </div>

      {/* Stage + progress (text — the real information channel) */}
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink-subtle">
          Stage {stage} of 6 · &ldquo;{stageName}&rdquo;
        </p>
        <ProgressBar
          size="lg"
          tone="accent"
          label={`${name} — progress to next stage`}
          value={progressToNext}
          seedFill={6}
          valueLabel={`${Math.round(progressToNext)}% to next`}
        />
        <p className="font-mono text-2xs text-ink-subtle tabular-nums">
          Team XP {teamXp.value.toLocaleString()} / {teamXp.max.toLocaleString()}
        </p>
      </div>

      {(todayGain != null || yourContribution != null) && (
        <div className="flex flex-col gap-0.5 border-t border-border pt-3 text-sm">
          {todayGain != null && (
            <p className="font-medium text-ink">+{todayGain} team XP today</p>
          )}
          {yourContribution != null && (
            <p className="text-ink-muted">▸ You added {yourContribution} of it</p>
          )}
        </div>
      )}

      {/* Idle copy — "quiet site," never sad. */}
      {stage === 0 && (
        <p className="text-sm text-ink-muted">Site&rsquo;s ready when the team is.</p>
      )}

      {/* Live stage announcements for screen readers. */}
      <span aria-live="polite" className="sr-only">
        {summary}
      </span>
    </section>
  );
}

export default TeamBuildPanel;
