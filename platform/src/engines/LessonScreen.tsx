"use client";

import { Button, Card, CardLabel } from "@/components/ui";
import { ChevronRightIcon } from "@/components/ui/Icons";
import type { Screen } from "@/lib/content/schema";
import { Disclosure } from "./Disclosure";
import { Markdown } from "./markdown";
import { SourcesPanel } from "./SourcesPanel";

type LessonScreenData = Extract<Screen, { kind: "lesson" }>;

export interface LessonScreenProps {
  screen: LessonScreenData;
  /** Award + advance. */
  onContinue: () => void;
  isLast: boolean;
}

/**
 * Teaching screen (learner-ui.md §2). One concept, ≤68ch measure, rendered
 * markdown, an optional Sources footnote panel + `asOf` stamp, and exactly one
 * forward action. Back is the player's quiet control (kept out of here so the
 * single highlight button is unambiguous).
 */
export function LessonScreen({ screen, onContinue, isLast }: LessonScreenProps) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <CardLabel>Lesson</CardLabel>
        <h1 className="text-xl font-bold text-ink">{screen.title}</h1>
        {screen.asOf && (
          <p className="font-mono text-2xs text-ink-subtle">{screen.asOf}</p>
        )}
      </div>

      <Markdown body={screen.body} />

      {/*
        Opt-in depth (content-model.md §2.1) — collapsed by default, no XP for
        opening. The core concept above stands without it; this is for the
        curious. Fast-rotting facts (prices, model specs) live here, not the body.
      */}
      {screen.goDeeper && (
        <Disclosure
          label="Go deeper"
          title={screen.goDeeper.title ?? "Go deeper"}
        >
          <div className="flex flex-col gap-4">
            <Markdown body={screen.goDeeper.body} />
            <SourcesPanel sources={screen.goDeeper.sources} />
          </div>
        </Disclosure>
      )}

      <SourcesPanel
        sources={screen.sources}
        asOf={undefined}
        factsVersion={screen.factsVersion}
      />

      <div className="flex justify-end pt-1">
        <Button
          variant="highlight"
          size="lg"
          rightIcon={<ChevronRightIcon size={18} />}
          onClick={onContinue}
        >
          {isLast ? "Finish module" : "Got it — next"}
        </Button>
      </div>
    </Card>
  );
}

export default LessonScreen;
