"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Button,
  Card,
  CardLabel,
  Textarea,
  TokenChips,
} from "@/components/ui";
import { ChevronRightIcon } from "@/components/ui/Icons";
import type { Screen } from "@/lib/content/schema";
import { SourcesPanel } from "./SourcesPanel";

type TokenVisualizerData = Extract<Screen, { kind: "token-visualizer" }>;

export interface TokenVisualizerScreenProps {
  screen: TokenVisualizerData;
  onContinue: () => void;
  isLast: boolean;
}

/**
 * Display tokenizer for the chips — a teaching approximation, NOT the model's
 * real tokenizer. Splits on whitespace, breaks longer/unusual words into ~4-char
 * subword pieces, and peels trailing punctuation into its own chip, so word
 * boundaries and rare-word splitting are visible. The authoritative running
 * count comes from /api/count-tokens (the AI seam).
 */
function displayTokens(text: string): string[] {
  if (!text) return [];
  const chunks = text.match(/\s*\S+/g) ?? [];
  const out: string[] = [];
  for (const chunk of chunks) {
    const lead = /^\s*/.exec(chunk)?.[0] ?? "";
    let word = chunk.slice(lead.length);
    const punct = /[.,;:!?()#=_]+$/.exec(word)?.[0] ?? "";
    if (punct) word = word.slice(0, word.length - punct.length);
    if (word.length <= 4) {
      if (word) out.push(lead + word);
    } else {
      let first = true;
      for (let i = 0; i < word.length; i += 4) {
        out.push((first ? lead : "") + word.slice(i, i + 4));
        first = false;
      }
    }
    if (punct) out.push(punct);
  }
  return out;
}

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 p-3">
      <div className="font-mono text-2xs uppercase tracking-[0.06em] text-ink-subtle">
        {label}
      </div>
      <div className="mt-1 font-mono text-base text-ink tabular-nums">{value}</div>
    </div>
  );
}

/**
 * Token visualizer (learner-ui.md §5). Text splits into visible chips with a
 * live, debounced token count and cost readout via the AI seam — the abstract
 * "tokens/cost" idea made tangible and cause→effect immediate.
 */
export function TokenVisualizerScreen({
  screen,
  onContinue,
  isLast,
}: TokenVisualizerScreenProps) {
  const [text, setText] = useState(screen.initialText);
  const [count, setCount] = useState<number | null>(null);
  const seq = useRef(0);

  const chips = useMemo(() => displayTokens(text), [text]);

  // Debounced authoritative token count from the API (works fully mocked).
  useEffect(() => {
    const id = ++seq.current;
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch("/api/count-tokens", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        const data = (await res.json()) as { count?: number };
        if (id === seq.current && typeof data.count === "number") {
          setCount(data.count);
        }
      } catch {
        /* leave the last good count on a transient failure */
      }
    }, 300);
    return () => window.clearTimeout(t);
  }, [text]);

  const tokensLabel = count == null ? "…" : String(count);
  const cost =
    count == null ? "—" : `$${((count * 3) / 1_000_000).toFixed(5)}`;

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <CardLabel>Token visualizer</CardLabel>
        <h1 className="text-xl font-bold text-ink">{screen.title}</h1>
        <p className="text-sm text-ink-muted">
          Type or paste text — watch it split into tokens.
        </p>
      </div>

      <Textarea
        aria-label="Text to tokenize"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
      />

      <Card flush className="bg-surface-sunken">
        {chips.length ? (
          <TokenChips tokens={chips} />
        ) : (
          <p className="text-sm text-ink-subtle">Start typing to see tokens.</p>
        )}
      </Card>

      <div
        className="flex overflow-hidden rounded-md border border-border divide-x divide-border"
        aria-live="polite"
      >
        <Readout label="Tokens" value={tokensLabel} />
        <Readout label="~Chars" value={String(text.length)} />
        <Readout label="Est. cost" value={cost} />
      </div>

      <ul className="flex flex-col gap-2">
        {screen.teachingPoints.map((point, i) => (
          <li key={i} className="flex gap-2 text-sm text-ink-muted">
            <span aria-hidden className="text-accent">
              ▸
            </span>
            <span className="max-w-prose">{point}</span>
          </li>
        ))}
      </ul>

      <SourcesPanel sources={screen.sources} factsVersion={screen.factsVersion} />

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

export default TokenVisualizerScreen;
