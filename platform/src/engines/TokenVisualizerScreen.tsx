"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Card, CardLabel, Textarea, TokenChips } from "@/components/ui";
import { ChevronRightIcon, DiamondIcon } from "@/components/ui/Icons";
import type { Screen } from "@/lib/content/schema";
import {
  isPricingStale,
  loadPricingConfig,
  type PricingConfig,
} from "@/lib/content/pricing";
import { Disclosure } from "./Disclosure";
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
 * boundaries and rare-word splitting are visible.
 *
 * Per learner-ui.md §5.1 the chip array is the SINGLE SOURCE OF TRUTH for the
 * primary token count (`primaryCount === chips.length`, by construction) — the
 * number the learner sees can never contradict the chips they can count.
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

/** USD cost formatter — these numbers are tiny, so keep the small ones legible. */
function formatCost(usd: number): string {
  if (usd <= 0) return "~$0.00";
  if (usd < 0.01) return `~$${usd.toFixed(6)}`;
  return `~$${usd.toFixed(4)}`;
}

/** output÷input price ratio, formatted "5" or "4.5" (never a hardcoded 5). */
function formatRatio(ratio: number): string {
  return Number.isInteger(ratio) ? String(ratio) : ratio.toFixed(1);
}

/* --------------------------------------------------------- cost strip --- */

/**
 * "What this text costs to send" (learner-ui.md §5.1d). Rows come from the
 * content config, never hardcoded; input cost = primaryCount × input price;
 * bars scale against the costliest row; provenance + staleness are surfaced;
 * the output-costs-more ratio is computed from config. Hidden entirely by the
 * caller when config is missing/invalid — never guess prices.
 */
function CostStrip({
  config,
  primaryCount,
}: {
  config: PricingConfig;
  primaryCount: number;
}) {
  // Rows need both prices (ratio needs output); null-priced rows don't render.
  const rows = useMemo(
    () =>
      config.models
        .filter((m) => m.inputPerMTok != null && m.outputPerMTok != null)
        .map((m) => ({
          ...m,
          inputPerMTok: m.inputPerMTok as number,
          outputPerMTok: m.outputPerMTok as number,
          inputCost: (primaryCount * (m.inputPerMTok as number)) / 1_000_000,
        }))
        .sort((a, b) => a.inputPerMTok - b.inputPerMTok),
    [config.models, primaryCount],
  );

  const stale = useMemo(() => isPricingStale(config), [config]);

  if (rows.length === 0) return null;

  const maxCost = Math.max(...rows.map((r) => r.inputCost), 0);
  // Highlighted row for the output-costs-more viz: the first (cheapest) row.
  const highlight = rows[0];
  const ratio = highlight.outputPerMTok / highlight.inputPerMTok;
  const ratioLabel = formatRatio(ratio);
  const inputBarPct = Math.max(4, (1 / ratio) * 100);

  return (
    <div className="flex flex-col gap-4">
      <table className="w-full border-collapse">
        <caption className="sr-only">
          What this text costs to send, per model — input cost of the current
          text.
        </caption>
        <tbody>
          {rows.map((r) => {
            const barPct = maxCost > 0 ? (r.inputCost / maxCost) * 100 : 0;
            return (
              <tr key={`${r.provider}-${r.name}`} className="align-middle">
                <th
                  scope="row"
                  className="py-1 pr-3 text-left font-mono text-xs font-normal text-ink"
                >
                  {r.name}
                  <span className="block text-2xs text-ink-subtle">
                    ${r.inputPerMTok.toFixed(2)}/M in · {r.provider}
                  </span>
                </th>
                <td className="w-full px-2 py-1">
                  <div
                    aria-hidden
                    className="h-2 w-full overflow-hidden rounded-pill border border-border bg-surface"
                  >
                    <div
                      className="h-full rounded-pill bg-accent"
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                </td>
                <td className="whitespace-nowrap py-1 pl-2 text-right font-mono text-xs tabular-nums text-ink-muted">
                  {formatCost(r.inputCost)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Cross-model caveat — closes the loop with the "why the difference?" beat. */}
      <p className="text-2xs text-ink-subtle">
        Counted with our illustrative split; each model&apos;s real tokenizer
        differs (see ↑).
      </p>

      {/* Output-costs-more — ratio computed per config for the highlighted row. */}
      <div className="flex flex-col gap-2 border-t border-border pt-3">
        <CardLabel>And if it writes this much back…</CardLabel>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="w-14 shrink-0 font-mono text-2xs uppercase tracking-[0.06em] text-ink-subtle">
              input
            </span>
            <div
              aria-hidden
              className="h-2 flex-1 overflow-hidden rounded-pill border border-border bg-surface"
            >
              <div
                className="h-full rounded-pill bg-accent/60"
                style={{ width: `${inputBarPct}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-14 shrink-0 font-mono text-2xs uppercase tracking-[0.06em] text-ink-subtle">
              output
            </span>
            <div
              aria-hidden
              className="h-2 flex-1 overflow-hidden rounded-pill border border-border bg-surface"
            >
              <div className="h-full w-full rounded-pill bg-accent" />
            </div>
            <span className="shrink-0 font-mono text-2xs text-ink-muted">
              ~{ratioLabel}× more
            </span>
          </div>
        </div>
        <p className="text-xs text-ink-muted">
          Output tokens typically cost ~{ratioLabel}× input on{" "}
          {highlight.name}.
        </p>
        <p className="text-2xs text-ink-subtle">
          Long answers cost more than long questions — a reason to ask for
          concise output.
        </p>
      </div>

      {/* Provenance + freshness stamp. */}
      <p className="text-2xs text-ink-subtle">
        {stale
          ? `⟳ prices may have changed — verified ${config.verified_at}`
          : `Prices per ${config.source ?? "provider price sheets"} · verified ${config.verified_at}`}
      </p>
    </div>
  );
}

/* --------------------------------------------------------- main screen --- */

/**
 * Token visualizer — Revision R1 (learner-ui.md §5.1). Text splits into visible
 * chips; the PRIMARY count is derived from the chips ("what you see is what you
 * count"), labeled as an illustrative split. When a live model connection
 * exists, a subordinate "Claude actually counts: M" line appears and any N≠M
 * mismatch is promoted into a teaching beat (auto-expanded once). In mock mode
 * the secondary line is hidden — no vendor name on a simulated number. A
 * config-driven cost-comparison strip makes the economics tangible.
 */
export function TokenVisualizerScreen({
  screen,
  onContinue,
  isLast,
}: TokenVisualizerScreenProps) {
  const [text, setText] = useState(screen.initialText);
  const [liveCount, setLiveCount] = useState<number | null>(null);
  const [mock, setMock] = useState<boolean | null>(null);
  const [whyOpen, setWhyOpen] = useState(false);
  const autoExpanded = useRef(false);
  const seq = useRef(0);

  const chips = useMemo(() => displayTokens(text), [text]);
  const primaryCount = chips.length; // single source of truth (§5.1a)

  const pricing = useMemo(() => loadPricingConfig(), []);

  // Debounced secondary count from the real tokenizer (§5.1b). ~500ms so it
  // visibly lags typing — that lag itself signals "this one phones home".
  useEffect(() => {
    const id = ++seq.current;
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch("/api/count-tokens", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });
        const data = (await res.json()) as { count?: number; mock?: boolean };
        if (id !== seq.current) return;
        if (typeof data.mock === "boolean") setMock(data.mock);
        if (typeof data.count === "number") setLiveCount(data.count);
      } catch {
        /* leave the last good count on a transient failure */
      }
    }, 500);
    return () => window.clearTimeout(t);
  }, [text]);

  const hasText = text.trim().length > 0;
  // Secondary line: live mode only, and only once we have a real number.
  const showSecondary = mock === false && hasText && liveCount != null;
  const mismatch = showSecondary && liveCount !== primaryCount;

  // First-ever mismatch auto-expands the teaching beat once (§5.1b).
  useEffect(() => {
    if (mismatch && !autoExpanded.current) {
      autoExpanded.current = true;
      setWhyOpen(true);
    }
  }, [mismatch]);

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
          <TokenChips tokens={chips} countLabel={false} />
        ) : (
          <p className="text-sm text-ink-subtle">Start typing to see tokens.</p>
        )}
      </Card>

      {/* PRIMARY — derived from the chips, labeled honestly (§5.1a). */}
      <div className="flex flex-col gap-1">
        <p
          aria-live="polite"
          className="font-mono text-lg text-ink tabular-nums"
        >
          {hasText ? (
            <>
              <span aria-hidden>≈ {primaryCount} tokens</span>
              <span className="text-sm text-ink-subtle"> · our illustrative split</span>
              <span className="sr-only">
                approximately {primaryCount} tokens, our illustrative split
              </span>
            </>
          ) : (
            <span className="text-ink-subtle">— tokens · type to see the split</span>
          )}
        </p>

        {/* SECONDARY — the real tokenizer; the mismatch as a teaching beat (§5.1b). */}
        {showSecondary && (
          <div className="flex flex-col gap-1">
            <p className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
              <span>
                Claude actually counts:{" "}
                <span className="tabular-nums text-ink">{liveCount}</span>
              </span>
              {mismatch && (
                <button
                  type="button"
                  aria-expanded={whyOpen}
                  onClick={() => setWhyOpen((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-sm font-medium text-accent"
                >
                  <DiamondIcon size={14} aria-hidden />
                  why the difference?
                </button>
              )}
            </p>
            {mismatch && whyOpen && (
              <p className="max-w-prose border-l-2 border-accent pl-3 text-sm text-ink-muted">
                Every model splits text its own way — our split is a simplified
                teaching model, Claude&apos;s is the real one, and GPT-class
                models split differently again.{" "}
                <span className="font-medium text-ink">
                  This is exactly why the same prompt costs different amounts on
                  different models.
                </span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* Cost-comparison strip — hidden entirely if config is missing/invalid. */}
      {pricing && (
        <Disclosure
          label="What this text costs to send"
          title="Cost by model"
          defaultOpen
        >
          <CostStrip config={pricing} primaryCount={primaryCount} />
        </Disclosure>
      )}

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
