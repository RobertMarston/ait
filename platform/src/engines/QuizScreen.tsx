"use client";

import { useState } from "react";
import { Button, Card, CardLabel, Option, OptionGroup } from "@/components/ui";
import {
  CheckIcon,
  ChevronRightIcon,
  DiamondIcon,
} from "@/components/ui/Icons";
import type { Screen } from "@/lib/content/schema";
import { SourcesPanel } from "./SourcesPanel";

type QuizData = Extract<Screen, { kind: "quiz" }>;

export interface QuizScreenProps {
  screen: QuizData;
  /** Fired once when the answer is resolved. `firstTry` gates the +5 bonus. */
  onComplete: (firstTry: boolean) => void;
  onContinue: () => void;
  isLast: boolean;
  positionLabel: string;
}

type Status = "idle" | "correct" | "wrong" | "revealed";

/**
 * Quiz card (learner-ui.md §3). Immediate, non-punitive feedback that always
 * teaches the "why": correct → success ✔ + XP; incorrect → a NEUTRAL diamond
 * and calm "here's the gap" language (never a red X), with free unlimited retry.
 */
export function QuizScreen({
  screen,
  onComplete,
  onContinue,
  isLast,
  positionLabel,
}: QuizScreenProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [awarded, setAwarded] = useState(false);

  const resolved = status === "correct" || status === "revealed";

  const award = (firstTry: boolean) => {
    if (awarded) return;
    setAwarded(true);
    onComplete(firstTry);
  };

  const check = () => {
    if (selected == null) return;
    if (selected === screen.correctIndex) {
      setStatus("correct");
      award(wrongAttempts === 0); // first try = no prior wrong checks / reveal
    } else {
      setStatus("wrong");
      setWrongAttempts((n) => n + 1);
    }
  };

  const tryAgain = () => {
    setSelected(null);
    setStatus("idle");
  };

  const seeWhy = () => {
    setStatus("revealed");
    award(false);
  };

  const feedbackFor = (i: number) => {
    if (!resolved && status !== "wrong") return undefined;
    if (resolved && i === screen.correctIndex) return "correct" as const;
    if (status === "wrong" && i === selected) return "incorrect" as const;
    return undefined;
  };

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <CardLabel>Check · {positionLabel}</CardLabel>
        <h1 className="text-lg font-semibold text-ink">{screen.question}</h1>
      </div>

      <OptionGroup legend={<span className="sr-only">{screen.question}</span>}>
        {screen.choices.map((choice, i) => (
          <Option
            key={i}
            name={`quiz-${screen.id}`}
            label={choice}
            checked={selected === i}
            disabled={resolved}
            onChange={() => {
              setSelected(i);
              if (status === "wrong") setStatus("idle");
            }}
            feedback={feedbackFor(i)}
          />
        ))}
      </OptionGroup>

      {/* Feedback + explanation */}
      {status === "wrong" && (
        <div className="flex items-start gap-2 rounded-md border border-border bg-surface-sunken p-4 text-sm">
          <DiamondIcon size={18} className="mt-0.5 shrink-0 text-ink-muted" />
          <p className="text-ink-muted">
            Not quite — here&rsquo;s the gap. Take another look, or reveal why.
          </p>
        </div>
      )}

      {resolved && (
        <div
          aria-live="polite"
          className="flex flex-col gap-3 rounded-md border border-border bg-surface-sunken p-4"
        >
          <div className="flex items-center gap-2">
            {status === "correct" ? (
              <>
                <CheckIcon size={18} className="text-success" />
                <span className="text-sm font-semibold text-success">
                  Correct.
                </span>
              </>
            ) : (
              <>
                <DiamondIcon size={18} className="text-ink-muted" />
                <span className="text-sm font-semibold text-ink">
                  Here&rsquo;s why.
                </span>
              </>
            )}
          </div>
          <p className="max-w-prose text-sm text-ink-muted">
            {screen.explanation}
          </p>
          <SourcesPanel sources={screen.sources} />
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap justify-end gap-3 pt-1">
        {status === "idle" && (
          <Button variant="highlight" onClick={check} disabled={selected == null}>
            Check answer
          </Button>
        )}
        {status === "wrong" && (
          <>
            <Button variant="ghost" onClick={seeWhy}>
              See why
            </Button>
            <Button variant="highlight" onClick={tryAgain}>
              Try again
            </Button>
          </>
        )}
        {resolved && (
          <Button
            variant="highlight"
            size="lg"
            rightIcon={<ChevronRightIcon size={18} />}
            onClick={onContinue}
          >
            {isLast ? "Finish module" : "Continue"}
          </Button>
        )}
      </div>
    </Card>
  );
}

export default QuizScreen;
