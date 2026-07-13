"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  Badge,
  BlueprintStamp,
  Button,
  Card,
  CardLabel,
  ProgressBar,
} from "@/components/ui";
import { CheckIcon, ChevronRightIcon, TrophyIcon } from "@/components/ui/Icons";
import type { ContentPack } from "@/lib/content/schema";
import { useProgress } from "@/lib/progress/ProgressProvider";
import {
  completedCount,
  firstIncompleteScreenId,
  packScreenIds,
  screenCount,
} from "@/lib/learn/pack-utils";
import { trackName } from "@/lib/learn/tracks";

/**
 * Pack overview — the lesson list within a pack, with per-lesson progress and a
 * Resume/Start deep-link into the screen player. When arrived at with `?done=1`
 * (after finishing the last screen) it leads with the module-complete
 * celebration (learner-ui.md — reduced-motion aware via the Badge/Toast kit).
 */
export function PackOverview({
  pack,
  done,
}: {
  pack: ContentPack;
  done: boolean;
}) {
  const { state } = useProgress();
  const isCompleted = (id: string) => state.screens[id]?.completed ?? false;

  // M5 — the completion stamp plays once when we land on the ?done=1 view.
  const badgeRef = useRef<HTMLSpanElement>(null);
  const [stampDone, setStampDone] = useState(false);

  const total = screenCount(pack);
  const completed = completedCount(pack, isCompleted);
  const pct = total ? (completed / total) * 100 : 0;
  const resumeId = firstIncompleteScreenId(pack, isCompleted);
  const packDone = completed === total;
  const earnedInPack = packScreenIds(pack)
    .map((id) => state.screens[id]?.xp ?? 0)
    .reduce((a, b) => a + b, 0);

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/"
        className="w-fit rounded-sm font-mono text-2xs uppercase tracking-[0.08em] text-ink-subtle hover:text-ink"
      >
        ← Learning path
      </Link>

      {done && packDone && !stampDone && (
        <BlueprintStamp
          xp={pack.manifest.xpTotal}
          targetRef={badgeRef}
          onDone={() => setStampDone(true)}
        />
      )}

      {done && packDone && (
        <Card className="flex flex-col items-center gap-4 border-highlight-strong text-center">
          <span ref={badgeRef} className="inline-flex">
            <Badge
              name="Module complete"
              detail={pack.manifest.title}
              state="just-earned"
              tone="xp"
              glyph={<TrophyIcon size={22} />}
            />
          </span>
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold text-ink">Module complete</h1>
            <p className="max-w-prose text-sm text-ink-muted">
              You finished {pack.manifest.title}. Everything you built here added
              to the team&rsquo;s progress, too.
            </p>
          </div>
          <Link href="/">
            <Button variant="highlight" rightIcon={<ChevronRightIcon size={18} />}>
              Back to path
            </Button>
          </Link>
        </Card>
      )}

      <div className="flex flex-col gap-3">
        <CardLabel>
          {trackName(pack.manifest.id)} · Level {String(pack.manifest.level)}
        </CardLabel>
        <h1 className="text-2xl font-bold text-ink">{pack.manifest.title}</h1>
        <p className="max-w-prose text-sm text-ink-muted">
          {pack.manifest.description}
        </p>
        <ProgressBar
          label="Pack progress"
          value={pct}
          seedFill={5}
          tone={packDone ? "success" : "accent"}
          valueLabel={`${completed} / ${total} screens · ${earnedInPack} / ${pack.manifest.xpTotal} XP`}
        />
        <div>
          <Link href={`/learn/${pack.manifest.id}/${resumeId}`}>
            <Button variant="highlight" rightIcon={<ChevronRightIcon size={18} />}>
              {completed === 0
                ? "Start module"
                : packDone
                  ? "Review module"
                  : "Resume"}
            </Button>
          </Link>
        </div>
      </div>

      <ol className="flex flex-col gap-3">
        {pack.lessons.map((lesson, li) => {
          const ids = lesson.screens.map((s) => s.id);
          const lc = ids.filter(isCompleted).length;
          const lessonDone = lc === ids.length;
          const firstId =
            ids.find((id) => !isCompleted(id)) ?? ids[0];
          return (
            <Card key={lesson.id} className="flex flex-col gap-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-sunken font-mono text-2xs text-ink-subtle"
                    aria-hidden
                  >
                    {lessonDone ? (
                      <CheckIcon size={16} className="text-success" />
                    ) : (
                      li + 1
                    )}
                  </span>
                  <span className="text-md font-semibold text-ink">
                    {lesson.title}
                  </span>
                </div>
                <Link href={`/learn/${pack.manifest.id}/${firstId}`}>
                  <Button variant="secondary" size="sm">
                    {lessonDone ? "Review" : lc > 0 ? "Resume" : "Start"}
                  </Button>
                </Link>
              </div>
              <ProgressBar
                label={`${lesson.title} progress`}
                value={ids.length ? (lc / ids.length) * 100 : 0}
                seedFill={4}
                tone={lessonDone ? "success" : "accent"}
                valueLabel={`${lc} / ${ids.length} screens`}
              />
            </Card>
          );
        })}
      </ol>
    </div>
  );
}

export default PackOverview;
