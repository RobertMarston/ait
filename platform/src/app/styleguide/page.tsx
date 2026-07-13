"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Badge,
  BlueprintStamp,
  Button,
  Card,
  CardLabel,
  CountUp,
  Header,
  Option,
  OptionGroup,
  ProgressBar,
  ScoreDial,
  StreakChip,
  TextInput,
  Textarea,
  ThemeToggle,
  Toast,
  ToastProvider,
  TokenChips,
  TeamBuildPanel,
  useToast,
} from "@/components/ui";
import { EASE } from "@/components/ui/motion";
import {
  ChevronRightIcon,
  PlayIcon,
  StarIcon,
  TrophyIcon,
} from "@/components/ui/Icons";

/* ----------------------------------------------------------------- helpers --- */

function Section({
  n,
  title,
  note,
  children,
}: {
  n: string;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4 border-t border-border pt-8">
      <div className="flex flex-col gap-1">
        <span className="font-mono text-2xs uppercase tracking-[0.08em] text-ink-subtle">
          {n}
        </span>
        <h2 className="text-lg font-semibold text-ink">{title}</h2>
        {note && <p className="max-w-prose text-sm text-ink-muted">{note}</p>}
      </div>
      {children}
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-2xs uppercase tracking-[0.06em] text-ink-subtle">
      {children}
    </span>
  );
}

function Cell({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

/** Naive display tokenizer for the visualizer demo (not production tokenization). */
function toTokens(text: string): string[] {
  if (!text) return [];
  return text.match(/\s*\S+/g) ?? [];
}

/* -------------------------------------------------------------- interactive --- */

function ToastRow() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="secondary"
        onClick={() => toast({ tone: "success", title: "Correct.", description: "+10 XP — you named length, topic, and audience." })}
      >
        Success toast
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ tone: "info", title: "Draft saved", description: "Your prompt was stored." })}
      >
        Info toast
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ tone: "celebrate", title: "Stage up!", description: "The team reached the Deck." })}
      >
        Celebrate toast
      </Button>
    </div>
  );
}

function QuizDemo() {
  const [choice, setChoice] = useState<string>("b");
  const [checked, setChecked] = useState(false);
  const correct = "b";

  const feedbackFor = (val: string) => {
    if (!checked) return undefined;
    if (val === correct) return "correct" as const;
    if (val === choice) return "incorrect" as const;
    return undefined;
  };

  return (
    <div className="flex max-w-xl flex-col gap-4">
      <OptionGroup legend="Which prompt gives the model the most usable context?">
        {[
          { v: "a", label: '"Write about pumps."' },
          {
            v: "b",
            label:
              '"Draft a 150-word spec note on centrifugal pump cavitation for a maintenance audience."',
          },
          { v: "c", label: '"Explain pumps in detail, be thorough."' },
        ].map((o) => (
          <Option
            key={o.v}
            name="quiz-demo"
            value={o.v}
            label={o.label}
            checked={choice === o.v}
            onChange={() => {
              setChoice(o.v);
              setChecked(false);
            }}
            feedback={feedbackFor(o.v)}
          />
        ))}
      </OptionGroup>
      <div className="flex gap-3">
        {!checked ? (
          <Button variant="highlight" onClick={() => setChecked(true)}>
            Check answer
          </Button>
        ) : (
          <Button variant="ghost" onClick={() => setChecked(false)}>
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}

function TokenVisualizerDemo() {
  const [text, setText] = useState("Draft a spec note on pump cavitation.");
  const tokens = useMemo(() => toTokens(text), [text]);
  const chars = text.length;
  const cost = (tokens.length * 0.000011).toFixed(4);

  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <TextInput
        label="Type or paste text — watch it split into tokens"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Card flush className="bg-surface-sunken">
        <TokenChips tokens={tokens} />
      </Card>
      <div className="grid grid-cols-3 overflow-hidden rounded-md border border-border font-mono text-xs">
        {[
          ["TOKENS", String(tokens.length)],
          ["~CHARS", String(chars)],
          ["EST. COST", `$${cost}`],
        ].map(([k, v], i) => (
          <div
            key={k}
            className={i < 2 ? "border-r border-border p-3" : "p-3"}
          >
            <div className="text-ink-subtle">{k}</div>
            <div className="mt-1 text-base text-ink tabular-nums">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DrillDemo() {
  const reduce = useReducedMotion();
  const [attempt, setAttempt] = useState<0 | 1>(0);
  // Coaching text "lands last" — gated on the dial's onRevealComplete callback
  // (M3). The drill engine never needs to know the dial's internal timing.
  const [coachingIn, setCoachingIn] = useState(false);
  const value = attempt === 0 ? null : 78;

  const reveal = () => {
    setCoachingIn(false);
    setAttempt(1);
  };
  const idle = () => {
    setCoachingIn(false);
    setAttempt(0);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-8">
        <div className="flex flex-col items-center gap-2">
          <ScoreDial
            value={value}
            delta={attempt === 1 ? 12 : undefined}
            onRevealComplete={() => setCoachingIn(true)}
          />
          <div className="flex gap-2">
            <Button size="sm" variant="secondary" onClick={idle}>
              Idle
            </Button>
            <Button size="sm" variant="secondary" onClick={reveal}>
              Reveal
            </Button>
          </div>
        </div>
        <div className="flex min-w-64 flex-1 flex-col gap-3">
          {[
            ["Clarity", 82, 14],
            ["Specificity", 71, 0],
            ["Context set", 88, 9],
            ["Constraints", 54, 0],
          ].map(([dim, val, d], i) => (
            <div key={dim as string} className="flex items-center gap-3">
              <span className="w-28 shrink-0 font-mono text-2xs uppercase tracking-[0.06em] text-ink-subtle">
                {dim}
              </span>
              <ProgressBar
                className="flex-1"
                label={`${dim} score`}
                value={attempt === 0 ? 0 : (val as number)}
                seedFill={attempt === 0 ? 0 : 4}
                // Bars fill left→right after the dial sweep, 60ms stagger (M3).
                revealDelay={0.5 + i * 0.06}
                tone={(val as number) >= 80 ? "success" : "accent"}
                valueLabel={
                  attempt === 0
                    ? "—"
                    : `${val}${(d as number) > 0 ? `  ▲ +${d}` : ""}`
                }
              />
            </div>
          ))}
        </div>
      </div>

      {/* Coaching line — slides up 8px + fades in only once the cascade lands. */}
      {attempt === 1 && (coachingIn || reduce) && (
        <motion.p
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          className="max-w-prose border-t border-border pt-3 text-sm text-ink"
        >
          <span className="font-semibold">Next lift:</span> Constraints — name the
          length and format so the model has an unmistakable target.
        </motion.p>
      )}
    </div>
  );
}

function ScoreDialStates() {
  return (
    <div className="flex flex-wrap gap-8">
      <Cell label="idle">
        <ScoreDial value={null} />
      </Cell>
      <Cell label="< 50 (amber)">
        <ScoreDial value={42} />
      </Cell>
      <Cell label="50–79 (accent)">
        <ScoreDial value={68} delta={9} />
      </Cell>
      <Cell label="80+ (success)">
        <ScoreDial value={91} delta={14} />
      </Cell>
    </div>
  );
}

function TeamBuildDemo() {
  const { toast } = useToast();
  const [stage, setStage] = useState(3);
  return (
    <div className="flex flex-wrap items-start gap-6">
      <TeamBuildPanel
        name="Kingsway Bridge"
        stage={stage}
        progressToNext={62}
        teamXp={{ value: 12480, max: 14000 }}
        todayGain="420"
        yourContribution="180"
        onStageUp={(s) =>
          toast({
            tone: "celebrate",
            title: "Stage up!",
            description: `The team reached stage ${s}.`,
          })
        }
      />
      <div className="flex flex-col gap-3">
        <Label>stage control (0–6)</Label>
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setStage((s) => Math.max(0, s - 1))}
            disabled={stage <= 0}
          >
            − stage
          </Button>
          <span className="font-mono text-sm text-ink tabular-nums">{stage}</span>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setStage((s) => Math.min(6, s + 1))}
            disabled={stage >= 6}
          >
            + stage
          </Button>
        </div>
        <p className="max-w-xs text-sm text-ink-muted">
          Increasing the stage craters a new SVG layer into place and fires a
          celebrate toast (the composed stage-up reward).
        </p>
      </div>
    </div>
  );
}

function BadgeDemo() {
  const [key, setKey] = useState(0);
  return (
    <div className="flex flex-wrap items-end gap-8">
      <Cell label="earned (accent)">
        <Badge name="First prompt" detail="Ran your first drill prompt." glyph={<StarIcon size={22} />} />
      </Cell>
      <Cell label="earned (xp gold)">
        <Badge name="Track complete" detail="Finished the Foundations track." tone="xp" glyph={<TrophyIcon size={22} />} />
      </Cell>
      <Cell label="locked">
        <Badge name="Judge calibration" state="locked" />
      </Cell>
      <Cell label="just-earned (replayable)">
        <div className="flex items-center gap-3">
          <Badge key={key} name="Streak keeper" detail="Present 5 days." state="just-earned" glyph={<StarIcon size={22} />} />
          <Button size="sm" variant="ghost" onClick={() => setKey((k) => k + 1)}>
            Replay
          </Button>
        </div>
      </Cell>
    </div>
  );
}

/* ------------------------------------------------------------------ motion --- */

/** M1 — the next-node breathing glow, isolated. */
function NodeBreatheDemo() {
  const reduce = useReducedMotion();
  return (
    <div className="flex items-center gap-6">
      <div className="flex flex-col items-center">
        <motion.span
          className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface"
          aria-hidden
          animate={reduce ? { scale: 1 } : { scale: [1, 1.015, 1] }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 3.2, ease: EASE.standard, repeat: Infinity }
          }
        >
          {!reduce && (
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
          {reduce && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full"
              style={{
                boxShadow:
                  "0 0 0 3px color-mix(in oklab, var(--highlight) 12%, transparent)",
              }}
            />
          )}
          <PlayIcon size={16} className="text-highlight" />
        </motion.span>
      </div>
      <span className="rounded-pill bg-surface-sunken px-2 py-1 font-mono text-2xs uppercase tracking-[0.08em] text-highlight-ink">
        You are here
      </span>
      <p className="max-w-xs text-sm text-ink-muted">
        3.2s glow pulse + 1.5% scale, only on the single active node. Reduced
        motion → a fixed 3px glow, no pulse.
      </p>
    </div>
  );
}

/** M2 — odometer count-up + bar settle on an XP gain, plus a mini travel chip. */
function XpTickDemo() {
  const reduce = useReducedMotion();
  const [xp, setXp] = useState(1840);
  const [chip, setChip] = useState<{ id: number; amount: number } | null>(null);
  const nextId = useRef(0);
  const max = 2200;

  const gain = (amount: number) => {
    setXp((v) => Math.min(max, v + amount));
    const id = nextId.current++;
    setChip({ id, amount });
    setTimeout(() => setChip((c) => (c && c.id === id ? null : c)), reduce ? 1500 : 900);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative flex max-w-md items-center gap-3">
        <span className="shrink-0 font-mono text-sm font-medium text-ink">Lv.4</span>
        <ProgressBar
          className="flex-1"
          tone="xp"
          label="XP to next level"
          value={xp}
          max={max}
          seedFill={4}
          valueLabel={
            <span className="tabular-nums">
              <CountUp value={xp} /> / {max.toLocaleString()} XP
            </span>
          }
        />
        <AnimatePresence>
          {chip && (
            <motion.span
              key={chip.id}
              aria-hidden
              className="pointer-events-none absolute -top-6 left-1/3 whitespace-nowrap rounded-pill border border-xp bg-surface px-2 py-0.5 font-mono text-2xs font-medium text-xp shadow-elev-2"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: reduce ? 1 : [0, 1, 1, 0], y: reduce ? 0 : -4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.75, ease: EASE.emphasized }}
            >
              +{chip.amount} XP
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => gain(40)}>
          +40 XP
        </Button>
        <Button size="sm" variant="secondary" onClick={() => gain(120)}>
          +120 XP
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setXp(1840)}>
          Reset
        </Button>
      </div>
    </div>
  );
}

/** M5 — replayable blueprint completion stamp. */
function StampDemo() {
  const [playing, setPlaying] = useState(false);
  const targetRef = useRef<HTMLSpanElement>(null);
  return (
    <div className="flex items-center gap-6">
      <Button variant="secondary" onClick={() => setPlaying(true)} disabled={playing}>
        Play stamp
      </Button>
      <span
        ref={targetRef}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface"
        aria-hidden
      >
        <TrophyIcon size={18} className="text-xp" />
      </span>
      <p className="max-w-xs text-sm text-ink-muted">
        Stamp settles (1.15→1.0, 8° tilt) + paper ripple, holds 1.2s, then shrinks
        into the node ✔. Reduced motion → fade only, no travel/ripple.
      </p>
      {playing && (
        <BlueprintStamp
          xp={120}
          targetRef={targetRef}
          onDone={() => setPlaying(false)}
        />
      )}
    </div>
  );
}

/* --------------------------------------------------------------------- page --- */

export default function StyleguidePage() {
  return (
    <ToastProvider>
      <Header
        trackLabel="Prompting"
        level={4}
        xp={{ value: 1840, max: 2200 }}
        streak={{ days: 5, todayLabel: "+3 today" }}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-ink">Scaffold — Style Guide</h1>
            <p className="mt-1 max-w-prose text-sm text-ink-muted">
              Every component in every state, both themes. Toggle the theme to QA
              light &ldquo;Paper&rdquo; and dark &ldquo;Blueprint.&rdquo; Hover /
              tab through controls to see hover &amp; focus states.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Label>theme</Label>
            <ThemeToggle />
          </div>
        </div>

        <Section n="01" title="Buttons" note="Orange 'highlight' is the single next action — at most one per view.">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="highlight" rightIcon={<ChevronRightIcon size={18} />}>
                Resume
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Delete</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" disabled>Primary</Button>
              <Button variant="highlight" disabled>Highlight</Button>
              <Button variant="secondary" disabled>Secondary</Button>
              <Button variant="ghost" disabled>Ghost</Button>
              <Button variant="danger" disabled>Delete</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm" leftIcon={<PlayIcon size={16} />}>Run prompt</Button>
              <Button size="md">Medium</Button>
              <Button size="lg" variant="highlight">Large action</Button>
            </div>
          </div>
        </Section>

        <Section n="02" title="Cards">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <CardLabel>Lesson</CardLabel>
              <p className="mt-2 text-md font-semibold text-ink">What a token is</p>
              <p className="mt-1 text-sm text-ink-muted">A chunk of text the model reads as one unit.</p>
            </Card>
            <Card interactive tabIndex={0} role="button">
              <CardLabel>Interactive</CardLabel>
              <p className="mt-2 text-md font-semibold text-ink">Prompt drill: clarity</p>
              <p className="mt-1 text-sm text-ink-muted">Hover to lift · tab for focus ring.</p>
            </Card>
            <Card flush className="bg-surface-sunken">
              <CardLabel>Flush / sunken</CardLabel>
              <p className="mt-2 text-sm text-ink-muted">No shadow — for nested wells.</p>
            </Card>
          </div>
        </Section>

        <Section n="03" title="Progress bars" note="Never fully empty in endowed-progress contexts — seeded with a small initial fill.">
          <div className="flex max-w-xl flex-col gap-5">
            <ProgressBar label="Within lesson" value={3} max={9} valueLabel="3 of 9" />
            <ProgressBar label="XP to next" tone="xp" value={1840} max={2200} seedFill={4} valueLabel="1,840 / 2,200 XP" />
            <ProgressBar label="Team stage" size="lg" value={62} seedFill={6} valueLabel="62% to next" />
            <ProgressBar label="Complete" tone="success" value={100} valueLabel="100%" />
          </div>
        </Section>

        <Section n="04" title="Score dial" note="Arc bands by value; numeral is always the primary channel. Paired with per-dimension mini bars.">
          <div className="flex flex-col gap-8">
            <ScoreDialStates />
            <div>
              <Label>drill workspace (idle → reveal)</Label>
              <div className="mt-3">
                <DrillDemo />
              </div>
            </div>
          </div>
        </Section>

        <Section n="05" title="Streak / presence chip" note="No broken / red / shame state — rewards presence only.">
          <div className="flex flex-wrap gap-4">
            <StreakChip days={5} todayLabel="+3 today" />
            <StreakChip days={1} />
            <StreakChip days={22} todayLabel="+8 today" />
          </div>
        </Section>

        <Section n="06" title="Badge" note="Locked reads as 'not yet,' never 'denied.' No danger color, ever.">
          <BadgeDemo />
        </Section>

        <Section n="07" title="Toast / notification" note="aria-live, auto-dismiss ~4s, pause on hover/focus, max 3 stacked. No error-shame toasts.">
          <div className="flex flex-col gap-5">
            <ToastRow />
            <div className="flex flex-wrap gap-3">
              <Toast tone="success" title="Correct." description="+10 XP" onClose={() => {}} />
              <Toast tone="info" title="Draft saved" description="Your prompt was stored." onClose={() => {}} />
              <Toast tone="celebrate" title="Badge earned" description="Streak keeper." onClose={() => {}} />
            </div>
          </div>
        </Section>

        <Section n="08" title="Text input / textarea">
          <div className="grid max-w-3xl gap-6 sm:grid-cols-2">
            <TextInput label="Default" placeholder="Type here…" hint="A short helper hint." />
            <TextInput label="Error" defaultValue="" error="This field can't be empty." />
            <TextInput label="Disabled" placeholder="Unavailable" disabled />
            <Textarea label="Textarea" placeholder="Longer free-text answer…" rows={3} />
            <div className="sm:col-span-2">
              <Label>drill editor variant</Label>
              <div className="mt-2">
                <Textarea
                  aria-label="Your prompt"
                  defaultValue={"Write a maintenance checklist for a rooftop HVAC unit. Audience: junior tech."}
                  rows={4}
                  footerLeft="41 tokens"
                  footerRight={<Button size="sm" variant="highlight" rightIcon={<ChevronRightIcon size={16} />}>Run prompt</Button>}
                />
              </div>
            </div>
          </div>
        </Section>

        <Section n="09" title="Radio / checkbox option (quiz)" note="Correct → success ✔; incorrect → NEUTRAL ◈ (never a red X). Whole row is the target. Interactive: pick + check.">
          <div className="flex flex-col gap-8">
            <QuizDemo />
            <div className="grid max-w-2xl gap-3 sm:grid-cols-2">
              <Cell label="checkbox default">
                <Option type="checkbox" name="cb" label="Include a length limit" />
              </Cell>
              <Cell label="checkbox checked">
                <Option type="checkbox" name="cb2" label="Name the audience" defaultChecked />
              </Cell>
              <Cell label="feedback correct">
                <Option name="fc" label="Names length + audience" feedback="correct" defaultChecked />
              </Cell>
              <Cell label="feedback incorrect">
                <Option name="fi" label='"Be thorough"' feedback="incorrect" defaultChecked />
              </Cell>
            </div>
          </div>
        </Section>

        <Section n="10" title="Token chip / visualizer" note="Alternating tints; boundary = gap + tint (colorblind-safe). Live count. Pop-in with stagger.">
          <TokenVisualizerDemo />
        </Section>

        <Section n="11" title="Header / app bar" note="Rendered sticky at the top of this page — logo slot, track label, level, XP bar, presence chip, theme toggle.">
          <p className="text-sm text-ink-muted">See the sticky bar at the very top of the page.</p>
        </Section>

        <Section n="12" title="Team-build panel (composite)" note="Layered SVG + progress bar + stage-up toast + a11y text summary. Idle = 'quiet site,' never sad.">
          <TeamBuildDemo />
        </Section>

        <Section
          n="13"
          title="Motion pass — M1–M5"
          note="The approved ambient-motion wave. Every item ships a reduced-motion fallback: turn on your OS 'reduce motion' setting (macOS: Accessibility ▸ Display ▸ Reduce motion; Windows: Settings ▸ Accessibility ▸ Visual effects ▸ Animation effects) and reload — all loops stop, celebrations become opacity-only snaps, and the ambient build-panel layers are removed entirely. No loop ever runs under reduced motion."
        >
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <Label>M1 · next-node breathing</Label>
              <NodeBreatheDemo />
            </div>

            <div className="flex flex-col gap-3">
              <Label>M2 · XP tick-up + bar settle + travel chip</Label>
              <XpTickDemo />
            </div>

            <div className="flex flex-col gap-3">
              <Label>M3 · score reveal cascade (dial → staggered bars → deltas → coaching)</Label>
              <DrillDemo />
            </div>

            <div className="flex flex-col gap-3">
              <Label>M4 · ambient site life (chain sway · grid drift · glint)</Label>
              <p className="max-w-prose text-sm text-ink-muted">
                Shown live in the team-build panel above (section 12) at stages
                1–5. The crane structure is fully static (revised per stakeholder
                review — a moving structure read as broken); only the hoist chain
                + hook swing gently (±2.5&deg;, 8s period) from the jib
                attachment point. The loops pause while any text input on the
                page is focused (click into the drill editor field to see them go
                quiet, ~3s to resume) and stop entirely at stage 6
                &ldquo;Opened.&rdquo;
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Label>M5 · blueprint completion stamp</Label>
              <StampDemo />
            </div>
          </div>
        </Section>
      </main>
    </ToastProvider>
  );
}
