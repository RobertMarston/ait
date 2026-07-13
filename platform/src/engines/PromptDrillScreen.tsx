"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Button,
  Card,
  CardLabel,
  ProgressBar,
  ScoreDial,
  Textarea,
} from "@/components/ui";
import {
  CheckIcon,
  ChevronRightIcon,
  DiamondIcon,
  PlayIcon,
} from "@/components/ui/Icons";
import type { JudgeResult } from "@/lib/ai";
import type { Screen } from "@/lib/content/schema";
import type { DrillAwardResult } from "@/lib/progress";
import { Disclosure } from "./Disclosure";

type DrillData = Extract<Screen, { kind: "prompt-drill" }>;

interface RespondResult {
  text: string;
  simulated: boolean;
}

export interface PromptDrillScreenProps {
  screen: DrillData;
  /** Record a scored attempt; returns best-so-far + previous-attempt deltas. */
  onScored: (
    score: number,
    dimensionScores: Record<string, number>,
  ) => DrillAwardResult;
  onContinue: () => void;
  isLast: boolean;
}

interface Scored {
  result: JudgeResult;
  award: DrillAwardResult;
  /** The exact prompt that was scored — what the MODEL RESPONSE panel answers. */
  prompt: string;
}

function deltaText(delta: number | undefined): string {
  if (delta == null || delta === 0) return "";
  return delta > 0 ? `  ▲ +${delta}` : `  ▼ ${delta}`;
}

/**
 * Prompt-drill workspace (learner-ui.md §4) — the centerpiece Mavis-Beacon
 * loop. Write a prompt → judge scores it → a PQS dial + per-dimension bars with
 * deltas vs the last attempt reveal, framed as one strength + one "next lift."
 * Best score persists; retry is free; the example unlocks after a scored
 * attempt. Coaches, never deflates.
 */
export function PromptDrillScreen({
  screen,
  onScored,
  onContinue,
  isLast,
}: PromptDrillScreenProps) {
  const [prompt, setPrompt] = useState("");
  const [tokens, setTokens] = useState<number | null>(null);
  const [scoring, setScoring] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [scored, setScored] = useState<Scored | null>(null);
  const [showExample, setShowExample] = useState(false);
  // M3 cascade — coaching text lands last, gated on the dial's reveal callback.
  const [coachIn, setCoachIn] = useState(false);
  // MODEL RESPONSE panel (§4) — load-on-demand so it costs nothing unless asked.
  const [respOpen, setRespOpen] = useState(false);
  const [response, setResponse] = useState<RespondResult | null>(null);
  const [respLoading, setRespLoading] = useState(false);
  const [respError, setRespError] = useState<string | null>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const seq = useRef(0);

  // Live, debounced token count for the editor footer.
  useEffect(() => {
    const id = ++seq.current;
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch("/api/count-tokens", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: prompt }),
        });
        const data = (await res.json()) as { count?: number };
        if (id === seq.current && typeof data.count === "number") {
          setTokens(data.count);
        }
      } catch {
        /* ignore transient count failures */
      }
    }, 300);
    return () => window.clearTimeout(t);
  }, [prompt]);

  const run = async () => {
    if (!prompt.trim()) {
      setError("Write a prompt before running it.");
      editorRef.current?.focus();
      return;
    }
    setError(null);
    setScoring(true);
    // A fresh attempt invalidates any previously revealed model response.
    setRespOpen(false);
    setResponse(null);
    setRespError(null);
    try {
      const res = await fetch("/api/judge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          rubric: screen.rubric,
          screenId: screen.id,
        }),
      });
      if (!res.ok) throw new Error("Judge request failed.");
      const result = (await res.json()) as JudgeResult;
      const award = onScored(result.score, result.dimensionScores);
      setCoachIn(false);
      setScored({ result, award, prompt });
      setShowExample((prev) => prev || award.attempts >= 1);
    } catch {
      setError("Scoring failed — try running the prompt again.");
    } finally {
      setScoring(false);
    }
  };

  // Fetch what the model actually answers to the scored prompt (§4). Called only
  // when the learner opens the panel, so no model cost is incurred otherwise.
  const revealResponse = async () => {
    if (!scored || response || respLoading) return;
    setRespLoading(true);
    setRespError(null);
    try {
      const res = await fetch("/api/respond", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: scored.prompt,
          screenContext: {
            scenario: screen.scenario,
            instructions: screen.instructions,
            screenId: screen.id,
          },
        }),
      });
      if (!res.ok) throw new Error("Response request failed.");
      const data = (await res.json()) as RespondResult;
      setResponse(data);
    } catch {
      setRespError("Couldn't load the response — try again.");
    } finally {
      setRespLoading(false);
    }
  };

  const refine = () => {
    editorRef.current?.focus();
    editorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Strength (highest) + single lift (lowest) dimension from the last attempt.
  const { strengthDim, liftDim } = useMemo(() => {
    if (!scored) return { strengthDim: null, liftDim: null };
    let hi: string | null = null;
    let lo: string | null = null;
    let hiV = -1;
    let loV = 101;
    for (const r of screen.rubric) {
      const v = scored.result.dimensionScores[r.dimension] ?? 0;
      if (v > hiV) {
        hiV = v;
        hi = r.dimension;
      }
      if (v < loV) {
        loV = v;
        lo = r.dimension;
      }
    }
    return { strengthDim: hi, liftDim: lo };
  }, [scored, screen.rubric]);

  const rubricByDim = useMemo(
    () => Object.fromEntries(screen.rubric.map((r) => [r.dimension, r])),
    [screen.rubric],
  );

  const overallDelta =
    scored && scored.award.prevScore != null
      ? scored.result.score - scored.award.prevScore
      : undefined;

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-col gap-2">
          <CardLabel>Drill · {screen.title}</CardLabel>
          <h1 className="text-lg font-semibold text-ink">{screen.title}</h1>
        </div>
        <span className="font-mono text-2xs text-ink-subtle tabular-nums">
          {scored ? `Attempt ${scored.award.attempts}` : "Attempt 1"}
          {scored ? ` · Best PQS so far ${scored.award.bestScore}` : ""}
        </span>
      </div>

      {/* Brief */}
      <div className="flex flex-col gap-3 rounded-md border border-border bg-surface-sunken p-4">
        <CardLabel>Brief</CardLabel>
        <p className="max-w-prose text-sm text-ink-muted">{screen.scenario}</p>
        <p className="max-w-prose text-sm font-medium text-ink">
          {screen.instructions}
        </p>
      </div>

      {/* Editor */}
      <Textarea
        ref={editorRef}
        aria-label="Your prompt"
        placeholder="Write your prompt here…"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={6}
        error={error ?? undefined}
        footerLeft={tokens == null ? "— tokens" : `${tokens} tokens`}
        footerRight={
          <Button
            variant="highlight"
            size="sm"
            leftIcon={<PlayIcon size={16} />}
            onClick={run}
            disabled={scoring}
          >
            {scoring ? "Scoring…" : scored ? "Run again" : "Run prompt"}
          </Button>
        }
      />

      {/* Score reveal */}
      {scored && (
        <div className="flex flex-col gap-5 rounded-md border border-border bg-surface-sunken p-5">
          <CardLabel>Prompt quality score</CardLabel>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <ScoreDial
              value={scored.result.score}
              delta={overallDelta}
              onRevealComplete={() => setCoachIn(true)}
              className="shrink-0"
            />
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              {screen.rubric.map((r, i) => {
                const cur = scored.result.dimensionScores[r.dimension] ?? 0;
                const prev = scored.award.prevDimensions?.[r.dimension];
                const delta = prev != null ? cur - prev : undefined;
                const isFocus = r.dimension === liftDim;
                return (
                  <div key={r.dimension} className="flex items-center gap-3">
                    <span className="flex w-28 shrink-0 flex-col">
                      <span className="font-mono text-2xs uppercase tracking-[0.06em] text-ink-subtle">
                        {r.dimension}
                      </span>
                      {isFocus && (
                        <span className="font-mono text-2xs text-highlight-ink">
                          ← focus here
                        </span>
                      )}
                    </span>
                    <ProgressBar
                      className="flex-1"
                      label={`${r.dimension} score`}
                      value={cur}
                      seedFill={4}
                      revealDelay={0.5 + i * 0.06}
                      tone={cur >= 80 ? "success" : "accent"}
                      valueLabel={`${cur}${deltaText(delta)}`}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* One strength + one lift — never a wall of criticism. */}
          <motion.div
            aria-live="polite"
            initial={false}
            animate={coachIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            className="flex flex-col gap-2 border-t border-border pt-4 text-sm"
          >
            {strengthDim && (
              <p className="flex items-start gap-2 text-ink">
                <CheckIcon size={16} className="mt-0.5 shrink-0 text-success" />
                <span>
                  <span className="font-semibold">Strong:</span>{" "}
                  {strengthDim} — {rubricByDim[strengthDim]?.description}
                </span>
              </p>
            )}
            {liftDim && (
              <p className="flex items-start gap-2 text-ink-muted">
                <DiamondIcon
                  size={16}
                  className="mt-0.5 shrink-0 text-highlight-ink"
                />
                <span>
                  <span className="font-semibold text-ink">Next lift:</span>{" "}
                  {liftDim} — {rubricByDim[liftDim]?.description}
                </span>
              </p>
            )}
            <p className="max-w-prose text-ink-subtle">{scored.result.feedback}</p>
          </motion.div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button variant="secondary" onClick={refine}>
              Refine ▸
            </Button>
            <Button
              variant="highlight"
              size="lg"
              rightIcon={<ChevronRightIcon size={18} />}
              onClick={onContinue}
            >
              {isLast ? "Finish module" : "Continue"}
            </Button>
          </div>
        </div>
      )}

      {/* MODEL RESPONSE panel (§4) — collapsed by default, load-on-demand. See
          what the model actually answers to your prompt, in both mock and real
          modes. Never blocks or degrades the judge flow above. */}
      {scored && (
        <Disclosure
          label="Model response"
          title={
            respOpen
              ? "What the model answered"
              : "Reveal what the model answers to your prompt"
          }
          open={respOpen}
          onOpenChange={(next) => {
            setRespOpen(next);
            if (next) void revealResponse();
          }}
        >
          {respLoading && (
            <p aria-live="polite" className="text-sm text-ink-muted">
              Running your prompt through the model…
            </p>
          )}
          {respError && (
            <p className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
              <DiamondIcon size={16} className="shrink-0 text-highlight-ink" />
              {respError}
              <button
                type="button"
                onClick={() => void revealResponse()}
                className="font-medium text-accent"
              >
                Try again
              </button>
            </p>
          )}
          {response && (
            <div className="flex flex-col gap-2" aria-live="polite">
              {response.simulated && (
                <span className="w-fit rounded-sm bg-surface px-2 py-0.5 font-mono text-2xs uppercase tracking-[0.06em] text-ink-subtle">
                  Simulated
                </span>
              )}
              <p className="max-w-prose whitespace-pre-wrap text-sm text-ink-muted">
                {response.text}
              </p>
            </div>
          )}
        </Disclosure>
      )}

      {/* Example reveal — unlocks after a scored attempt (try before you copy). */}
      {showExample && (
        <details className="rounded-md border border-border bg-surface-sunken p-4">
          <summary className="cursor-pointer text-sm font-medium text-accent">
            Show a strong example prompt
          </summary>
          <p className="mt-3 max-w-prose whitespace-pre-wrap font-mono text-sm text-ink-muted">
            {screen.exampleGoodPrompt}
          </p>
        </details>
      )}
    </Card>
  );
}

export default PromptDrillScreen;
