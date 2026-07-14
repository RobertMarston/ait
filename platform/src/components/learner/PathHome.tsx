"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Button, Card, CardLabel, ProgressBar } from "@/components/ui";
import { EASE } from "@/components/ui/motion";
import {
  CheckIcon,
  ChevronRightIcon,
  LockIcon,
  PlayIcon,
} from "@/components/ui/Icons";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { estMinutes } from "@/lib/learn/tracks";

export interface PackSummary {
  id: string;
  title: string;
  level: string;
  description: string;
  prerequisites: string[];
  xpTotal: number;
  note?: string;
  track: string;
  lessonCount: number;
  /** Ordered screen ids across the whole pack. */
  screenIds: string[];
}

interface PackView extends PackSummary {
  completed: number;
  total: number;
  pct: number;
  done: boolean;
  unlocked: boolean;
  resumeScreenId: string;
}

/**
 * Learning-path home (learner-ui.md §1). Tracks presented as a choice (autonomy)
 * over a vertical path of pack nodes joined by the "scaffold pole" motif. The
 * current node carries the single orange Resume action + "YOU ARE HERE"; locked
 * nodes state their unlock step in plain, non-punitive language; every progress
 * bar is seeded so it never reads empty (endowed progress).
 */
// ⚠️ DEMO MODE — REVERT BEFORE PRODUCTION (stakeholder request, 2026-07-14).
// When NEXT_PUBLIC_DEMO_UNLOCK=true (set in .env.local), every pack is unlocked
// regardless of prerequisites so the whole catalog can be browsed in demos.
// Production behavior: remove the flag from .env.local (or set it false) and
// packs lock by prerequisite progression again. Tracked in .env.example.
const DEMO_UNLOCK_ALL = process.env.NEXT_PUBLIC_DEMO_UNLOCK === "true";

export function PathHome({ packs }: { packs: PackSummary[] }) {
  const { state } = useProgress();
  const isCompleted = (id: string) => state.screens[id]?.completed ?? false;

  // First pass: per-pack completion.
  const doneMap: Record<string, boolean> = {};
  for (const p of packs) {
    doneMap[p.id] =
      p.screenIds.length > 0 && p.screenIds.every(isCompleted);
  }

  const views: PackView[] = packs.map((p) => {
    const completed = p.screenIds.filter(isCompleted).length;
    const total = p.screenIds.length;
    const unlocked =
      DEMO_UNLOCK_ALL || p.prerequisites.every((pr) => doneMap[pr]);
    const resumeScreenId =
      p.screenIds.find((id) => !isCompleted(id)) ??
      p.screenIds[p.screenIds.length - 1];
    return {
      ...p,
      completed,
      total,
      pct: total ? (completed / total) * 100 : 0,
      done: doneMap[p.id],
      unlocked,
      resumeScreenId,
    };
  });

  // The active node: first unlocked, not-yet-finished pack in path order.
  const activeId = views.find((v) => v.unlocked && !v.done)?.id;

  return (
    <div className="flex flex-col gap-8">
      {/* Track chooser — autonomy: pick a path. */}
      <section className="flex flex-col gap-3">
        <CardLabel>Choose your track</CardLabel>
        <div className="grid gap-3 sm:grid-cols-3">
          {views.map((v) => (
            <Card
              key={v.id}
              flush
              className="flex flex-col gap-2 bg-surface-sunken"
            >
              <span className="font-mono text-2xs uppercase tracking-[0.08em] text-ink-subtle">
                {v.track}
              </span>
              <span className="text-md font-semibold text-ink">{v.title}</span>
              <ProgressBar
                label={`${v.track} progress`}
                value={v.pct}
                seedFill={5}
                tone={v.done ? "success" : "accent"}
                valueLabel={`${Math.round(v.pct)}%`}
              />
            </Card>
          ))}
        </div>
      </section>

      {/* The path. */}
      <section className="flex flex-col gap-1">
        <h1 className="mb-3 text-xl font-bold text-ink">Your learning path</h1>
        <ol className="flex flex-col">
          {views.map((v, i) => (
            <PathNode
              key={v.id}
              view={v}
              isActive={v.id === activeId}
              isLastNode={i === views.length - 1}
            />
          ))}
        </ol>
      </section>
    </div>
  );
}

function PathNode({
  view,
  isActive,
  isLastNode,
}: {
  view: PackView;
  isActive: boolean;
  isLastNode: boolean;
}) {
  const { done, unlocked } = view;
  const minutes = estMinutes(view.total);
  const reduce = useReducedMotion();
  // M1 — the single next-action node breathes: a slow glow pulse at whisper
  // volume that points at the orange "YOU ARE HERE" action without competing
  // with it. Only ever the one active node.
  const breathing = isActive && !reduce;

  const statusIcon = done ? (
    <CheckIcon size={18} className="text-success" />
  ) : !unlocked ? (
    <LockIcon size={16} className="text-ink-disabled" />
  ) : isActive ? (
    <PlayIcon size={16} className="text-highlight" />
  ) : (
    <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
  );

  return (
    <li className="flex gap-4">
      {/* Scaffold-pole rail: a node marker + the connective line. */}
      <div className="flex flex-col items-center">
        <motion.span
          className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface"
          aria-hidden
          animate={breathing ? { scale: [1, 1.015, 1] } : { scale: 1 }}
          transition={
            breathing
              ? { duration: 3.2, ease: EASE.standard, repeat: Infinity }
              : { duration: 0 }
          }
        >
          {/* Breathing glow — box-shadow spread pulse at ~whisper opacity
              (transform + opacity only, compositor-friendly). */}
          {breathing && (
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-full"
              style={{
                boxShadow:
                  "0 0 0 6px color-mix(in oklab, var(--highlight) 22%, transparent)",
              }}
              animate={{ opacity: [0, 0.5, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 3.2, ease: EASE.standard, repeat: Infinity }}
            />
          )}
          {/* Reduced-motion fallback — a fixed 3px highlight glow, no pulse
              (the "YOU ARE HERE" tag still carries the meaning). */}
          {isActive && reduce && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full"
              style={{
                boxShadow:
                  "0 0 0 3px color-mix(in oklab, var(--highlight) 12%, transparent)",
              }}
            />
          )}
          {statusIcon}
        </motion.span>
        {!isLastNode && <span className="w-px flex-1 bg-border" />}
      </div>

      {/* Node card. */}
      <Card
        className={
          "mb-5 flex flex-1 flex-col gap-3 " +
          (isActive ? "border-highlight-strong" : "")
        }
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-2xs uppercase tracking-[0.08em] text-ink-subtle">
              {view.track} · Level {view.level}
            </span>
            <span className="text-md font-semibold text-ink">{view.title}</span>
          </div>
          {isActive && (
            <span className="rounded-pill bg-surface-sunken px-2 py-1 font-mono text-2xs uppercase tracking-[0.08em] text-highlight-ink">
              You are here
            </span>
          )}
          {done && (
            <span className="rounded-pill bg-surface-sunken px-2 py-1 font-mono text-2xs uppercase tracking-[0.08em] text-success">
              Done
            </span>
          )}
        </div>

        <p className="max-w-prose text-sm text-ink-muted">{view.description}</p>

        <ProgressBar
          label={`${view.title} progress`}
          value={view.pct}
          seedFill={5}
          tone={done ? "success" : "accent"}
          valueLabel={`${view.completed} / ${view.total} screens · ${view.lessonCount} lessons · ${view.xpTotal} XP`}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-2xs text-ink-subtle">
            {unlocked
              ? `~${minutes} min`
              : `Locked — finish ${view.prerequisites.join(", ")} to unlock`}
          </span>

          {done ? (
            <Link href={`/learn/${view.id}`}>
              <Button variant="secondary" size="sm">
                Review
              </Button>
            </Link>
          ) : !unlocked ? (
            <Button variant="secondary" size="sm" disabled>
              Locked
            </Button>
          ) : isActive ? (
            <Link href={`/learn/${view.id}/${view.resumeScreenId}`}>
              <Button
                variant="highlight"
                rightIcon={<ChevronRightIcon size={18} />}
              >
                {view.completed > 0 ? "Resume" : "Start"}
              </Button>
            </Link>
          ) : (
            <Link href={`/learn/${view.id}`}>
              <Button variant="secondary" size="sm">
                Open
              </Button>
            </Link>
          )}
        </div>
      </Card>
    </li>
  );
}

export default PathHome;
