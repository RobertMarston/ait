"use client";

import { useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, CardLabel, ProgressBar, useToast } from "@/components/ui";
import {
  LessonScreen,
  QuizScreen,
  TokenVisualizerScreen,
  PromptDrillScreen,
} from "@/engines";
import type { ContentPack } from "@/lib/content/schema";
import { useProgress } from "@/lib/progress/ProgressProvider";
import type { AwardResult } from "@/lib/progress";
import { flattenScreens, lessonScreenIds, packScreenIds } from "@/lib/learn/pack-utils";
import { trackName } from "@/lib/learn/tracks";

/**
 * Screen-by-screen module player. Renders the right engine for the current
 * screen kind, awards XP + fires toasts on completion (bonuses included), and
 * moves the learner forward with a progress rail always in view. Finishing the
 * last screen routes to the pack overview's module-complete celebration.
 */
export function Player({
  pack,
  screenId,
}: {
  pack: ContentPack;
  screenId: string;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const { store } = useProgress();

  const flat = useMemo(() => flattenScreens(pack), [pack]);
  const idx = flat.findIndex((f) => f.screen.id === screenId);
  const current = flat[idx];

  const packId = pack.manifest.id;
  const allScreenIds = useMemo(() => packScreenIds(pack), [pack]);

  const isLast = idx === flat.length - 1;

  const goNext = useCallback(() => {
    if (isLast) {
      router.push(`/learn/${packId}?done=1`);
    } else {
      router.push(`/learn/${packId}/${flat[idx + 1].screen.id}`);
    }
  }, [isLast, router, packId, flat, idx]);

  const goPrev = useCallback(() => {
    if (idx > 0) router.push(`/learn/${packId}/${flat[idx - 1].screen.id}`);
  }, [idx, router, packId, flat]);

  // Raise the XP toast + any bonus toasts for an award result.
  const celebrate = useCallback(
    (result: AwardResult, screenTitle: string) => {
      const bonusXp = result.bonuses.reduce((s, b) => s + b.xp, 0);
      const base = result.xpAwarded - bonusXp;
      if (base > 0) {
        toast({ tone: "success", title: `+${base} XP`, description: screenTitle });
      }
      for (const b of result.bonuses) {
        const celebrateKinds =
          b.kind === "lesson-complete" || b.kind === "module-complete";
        toast({
          tone: celebrateKinds ? "celebrate" : "success",
          title: `+${b.xp} XP · ${b.label}`,
        });
      }
    },
    [toast],
  );

  const completionCtx = useCallback(
    () =>
      current
        ? {
            packId,
            lessonId: current.lessonId,
            screenId: current.screen.id,
            baseXp: current.screen.xp,
            lessonScreenIds: lessonScreenIds(pack, current.lessonId),
            packScreenIds: allScreenIds,
          }
        : null,
    [current, packId, pack, allScreenIds],
  );

  if (!current) {
    return (
      <p className="text-sm text-ink-muted">
        Screen not found.{" "}
        <Link href={`/learn/${packId}`} className="text-accent underline">
          Back to the module
        </Link>
        .
      </p>
    );
  }

  const screen = current.screen;

  const advanceSimple = () => {
    const ctx = completionCtx();
    if (ctx) celebrate(store.completeScreen(ctx), screen.title);
    goNext();
  };

  const engine = () => {
    switch (screen.kind) {
      case "lesson":
        return (
          <LessonScreen
            key={screen.id}
            screen={screen}
            onContinue={advanceSimple}
            isLast={isLast}
          />
        );
      case "token-visualizer":
        return (
          <TokenVisualizerScreen
            key={screen.id}
            screen={screen}
            onContinue={advanceSimple}
            isLast={isLast}
          />
        );
      case "quiz":
        return (
          <QuizScreen
            key={screen.id}
            screen={screen}
            positionLabel={`${current.screenInLesson} of ${current.lessonScreenCount}`}
            onComplete={(firstTry) => {
              const ctx = completionCtx();
              if (ctx) celebrate(store.completeQuiz({ ...ctx, firstTry }), screen.title);
            }}
            onContinue={goNext}
            isLast={isLast}
          />
        );
      case "prompt-drill":
        return (
          <PromptDrillScreen
            key={screen.id}
            screen={screen}
            onScored={(score, dimensionScores) => {
              const ctx = completionCtx()!;
              const result = store.completeDrill({
                ...ctx,
                score,
                dimensionScores,
              });
              celebrate(result, screen.title);
              return result;
            }}
            onContinue={goNext}
            isLast={isLast}
          />
        );
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Progress rail — always in view (progress visible). */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardLabel>
            {trackName(packId)} · {current.lessonTitle}
          </CardLabel>
          <span className="font-mono text-2xs text-ink-subtle tabular-nums">
            Screen {current.screenInLesson} of {current.lessonScreenCount} ·{" "}
            {idx + 1}/{flat.length} in module
          </span>
        </div>
        <ProgressBar
          label="Progress within lesson"
          value={current.screenInLesson}
          max={current.lessonScreenCount}
          valueLabel={`${current.screenInLesson} of ${current.lessonScreenCount}`}
        />
        <div className="flex items-center justify-between">
          <Link
            href={`/learn/${packId}`}
            className="rounded-sm font-mono text-2xs uppercase tracking-[0.08em] text-ink-subtle hover:text-ink"
          >
            ← Module
          </Link>
          {idx > 0 && (
            <Button variant="ghost" size="sm" onClick={goPrev}>
              Back
            </Button>
          )}
        </div>
      </div>

      {engine()}
    </div>
  );
}

export default Player;
