# Scaffold — Learner UI

> The MVP vertical slice, screen by screen. Every screen obeys the three product
> laws: **progress is always visible · feedback is immediate · the next action is
> obvious.** Each design decision carries a one-line note on the psychology it
> serves. Colors reference semantic tokens ([`tokens.css`](./tokens.css)); ratios
> live in [`design-system.md`](./design-system.md) §2.

Wireframes are schematic — proportions, hierarchy, and content, not pixel specs.

---

## 0. The persistent frame

Every learner screen shares a fixed top **XP/progress header** and a docked
**team-build companion panel** (right rail on desktop, collapsible drawer on
mobile). The center column is the active task.

```
┌───────────────────────────────────────────────────────────────────────────┐
│  ▚ SCAFFOLD    ● Foundations track      Lv.4  ▓▓▓▓▓▓▓▓░░ 1,840 / 2,200 XP   │  ← header (§6)
│                                          🔥 present 5 days · +3 today        │
├──────────────────────────────────────────────────────┬────────────────────┤
│                                                        │  TEAM BUILD        │
│                    ACTIVE TASK                         │  "Kingsway Bridge" │  ← companion (§7)
│              (path / lesson / quiz / drill / tokens)   │                    │
│                                                        │   ▟▙  stage 3/6    │
│                                                        │  ████ 62% to next  │
└──────────────────────────────────────────────────────┴────────────────────┘
```

*Psychology:* the header (competence + endowed progress) and the build panel
(relatedness) are **always on screen**, so a learner never loses the sense of
"I'm growing / we're building" while heads-down in a task.

Mono type is used for the small ALL-CAPS section labels ("TEAM BUILD",
"FOUNDATIONS TRACK") — the technical-drawing annotation voice; signals a serious
tool, not a game for children.

---

## 1. Module home / learning path

The map of the course. A vertical **path of module nodes**, grouped into tracks
the learner chooses among.

```
┌──────────────────────────────────────────────────────────┐
│  CHOOSE YOUR TRACK                                         │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐             │  ← autonomy: pick a track
│  │Foundations │ │ Prompting  │ │ Governance │             │
│  │ ●●●●○  80% │ │ ●●○○○  40% │ │ ○○○○○   0% │             │
│  └────────────┘ └───[active]─┘ └────────────┘             │
│                                                            │
│  PROMPTING PATH                                            │
│                                                            │
│     ✔ Tokens & context      ── done                        │
│     │                                                      │
│     ✔ Anatomy of a prompt   ── done                        │
│     │                                                      │
│    (▶) Prompt drill: clarity ── YOU ARE HERE  [ Resume ▸ ] │  ← obvious next action
│     │                          ~8 min · +40 XP             │
│     ○  Rubrics & scoring     ── locked (finish drill)      │
│     │                                                      │
│     ○  Judge calibration     ── locked                     │
└──────────────────────────────────────────────────────────┘
```

**Decisions & psychology**
- Three tracks presented as a **choice**, not a fixed march. → *SDT autonomy —
  learners select their path.*
- The current node is pre-highlighted with a filled orange **Resume** button and a
  "YOU ARE HERE" tag — one unambiguous primary action. → *Next action obvious;
  reduces decision cost / cognitive load.*
- Every node shows **time-to-complete + XP reward** up front. → *Goal-gradient:
  making the small, near reward concrete pulls the learner into it.*
- Completed nodes keep a persistent ✔ and the track cards show a % ring that is
  **never empty at start** — a brand-new learner's Foundations card reads e.g.
  "5%" from account setup, not 0%. → *Endowed-progress effect: progress already
  begun is far more likely to be finished.*
- Locked nodes state their unlock condition in plain text, framed as a
  next-step ("finish drill"), never as a barrier or scold. → *Non-punitive.*
- Connective line between nodes is the literal "scaffold pole" motif tying the
  brand together.

---

## 2. Lesson screen

Teaching content. **One concept per screen**, short.

```
┌──────────────────────────────────────────────────────────┐
│  PROMPTING · 3 of 9                     ▓▓▓░░░░░░ within  │  ← in-lesson progress
│                                                           │
│  What a token actually is                                 │  ← single H1 concept
│                                                           │
│  A token is a chunk of text the model reads as one unit.  │
│  Roughly ¾ of a word in English. "Scaffolding" is two     │
│  tokens: [Scaffold][ing].                                 │
│                                                           │
│  ┌─────────────────────────────────────────────────┐     │
│  │  [Scaffold][ing]  is  [two]  [tokens]            │     │  ← one inline visual
│  └─────────────────────────────────────────────────┘     │
│                                                           │
│  ▸ Why it matters: you pay per token, and context has a   │
│    token budget.                                          │
│                                                           │
│                          [  Got it — next ▸  ]            │  ← single forward action
└──────────────────────────────────────────────────────────┘
```

**Decisions & psychology**
- Strictly one idea, ≤68ch measure, one supporting visual. → *Cognitive-load
  management; respects 5–15 min sessions.*
- A thin **within-lesson** progress bar ("3 of 9") sits above the fold. →
  *Goal-gradient: seeing "6 to go" accelerates completion near the end.*
- Exactly one forward button; back is available but visually quiet. → *Next action
  obvious.*
- Prose is plain, technical, peer-level ("you pay per token") — no mascots, no
  baby-talk. → *Respect for an engineering audience; drives adoption.*

---

## 3. Quiz card

Check for understanding. Immediate, non-punitive feedback.

```
┌──────────────────────────────────────────────────────────┐
│  CHECK · Q2 of 4                                          │
│                                                           │
│  Which prompt gives the model the most usable context?    │
│                                                           │
│   ○  "Write about pumps."                                 │
│   ●  "Draft a 150-word spec note on centrifugal pump      │  ← selected
│       cavitation for a maintenance audience."             │
│   ○  "Explain pumps in detail, be thorough."              │
│                                                           │
│                                   [  Check answer  ]      │
└──────────────────────────────────────────────────────────┘

        ── after submit (correct) ──────────────────────────
│  ✔  Correct.  +10 XP                                      │  ← green + icon + number
│  The winning prompt names length, topic, and audience.    │  ← teaches the "why"
│                                   [  Continue ▸  ]         │

        ── after submit (incorrect) ────────────────────────
│  ◈  Not quite — here's the gap.                           │  ← neutral tone, no red "X" shame
│  "Be thorough" doesn't tell the model *what* to include.  │
│  The specific option names length + audience.             │
│                          [  Try again  ]  [  See why ▸ ]  │  ← retry, no penalty
```

**Decisions & psychology**
- Feedback fires the instant an answer is checked, and **always explains the why**.
  → *Immediate-feedback loop (the Mavis Beacon pattern) — feedback must teach, not
  just grade.*
- Correct shows `--success` + ✔ + an XP number; incorrect uses a **neutral**
  diamond glyph and calm language ("here's the gap"), never a blaring red X. Retry
  is free and unlimited. → *Non-punitive; competence framed as reachable, so a wrong
  answer motivates a second attempt instead of triggering withdrawal.*
- Color is never the only signal (icon + label always accompany it). → *Accessibility
  / colorblind-safe.*
- XP is awarded on the card, visibly. → *Endowed progress + immediate reward.*

---

## 4. Prompt-drill workspace *(the centerpiece — Mavis Beacon loop)*

The learner writes a prompt → the model responds → an LLM judge scores it across a
rubric, producing a **Prompt Quality Score (PQS)**. Designed so the score
*coaches*, never *deflates*.

```
┌───────────────────────────────────────────────────────────────────────────┐
│  DRILL · Clarity & specificity            Attempt 2   ·   Best PQS so far 74 │
│                                                                             │
│  BRIEF                                                                       │
│  Get the model to produce a maintenance checklist for a rooftop HVAC unit,  │
│  suitable for a junior technician.                                          │
│                                                                             │
│  ┌── YOUR PROMPT ──────────────────────────────┐  ┌── MODEL RESPONSE ─────┐ │
│  │ Write a maintenance checklist for a rooftop  │  │ (streams in after     │ │
│  │ HVAC unit. Audience: junior tech. Use short  │  │  you submit)          │ │
│  │ imperative steps, group by system, flag any  │  │                       │ │
│  │ safety lockout steps.                        │  │  1. Isolate power ... │ │
│  │                                              │  │  ...                  │ │
│  │  [ 41 tokens ]              [ Run prompt ▸ ] │  │                       │ │
│  └──────────────────────────────────────────────┘  └───────────────────────┘ │
│                                                                             │
│  ┌── PROMPT QUALITY SCORE ─────────────────────────────────────────────┐    │
│  │                                                                       │    │
│  │        ╭───────╮      Clarity        ▓▓▓▓▓▓▓▓░░  82   ▲ +14           │    │
│  │        │  78   │      Specificity    ▓▓▓▓▓▓▓░░░  71                    │    │
│  │        │ /100  │      Context set    ▓▓▓▓▓▓▓▓▓░  88   ▲ +9            │    │
│  │        ╰───────╯      Constraints    ▓▓▓▓▓░░░░░  54   ← focus here     │    │
│  │      (dial, green)                                                     │    │
│  │                                                                       │    │
│  │  ✔ Strong: you named the audience and asked for grouped steps.        │    │
│  │  ◈ Next lift: no length limit or format spec — add "≤12 bullets,      │    │
│  │    markdown" to raise Constraints.                     [ Refine ▸ ]   │    │
│  └───────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────┘
```

**How scoring is presented — the anti-deflation design**

- **One headline number in a dial (0–100), plus per-dimension bars.** The dial
  gives a single graspable signal; the bars show *where* to improve so the score is
  actionable, not a verdict. → *SDT competence — growth must be visible and legible.*
- **Show the delta, not just the level.** Each dimension shows `▲ +14` vs the
  learner's previous attempt. Even a mediocre absolute score feels like winning when
  the arrow points up. → *Competence + goal-gradient; progress framing beats
  status framing.*
- **Always name a strength first, then exactly one "next lift."** Never a wall of
  criticism. One concrete, copy-pasteable improvement keeps the loop tight and the
  cognitive load low. → *Immediate-feedback loop / Mavis Beacon; one actionable
  correction per rep.*
- **Lowest dimension is tagged "focus here," not "fail."** Language and color are
  coaching, not punitive — a low bar uses `--ink-muted`/neutral, reserving `--danger`
  for genuine errors (e.g. an empty prompt), never for a low-but-valid score. →
  *Non-punitive; competence-supportive.*
- **"Best PQS so far" persists** and the workspace invites re-attempts freely; the
  score you carry forward is your *best*, so trying again can only help. → *Removes
  fear of the retry — endowed progress on the skill itself.*
- **Dial color tracks band** (below ~50 neutral amber-ink, 50–79 accent blue, 80+
  success green) but the numeral is always the primary channel. → *Accessibility;
  never color-only.*
- **The [Refine ▸] button pre-scrolls to the prompt editor** so the next rep is one
  click away. → *Next action obvious; keeps the drill loop frictionless.*

**Motion:** dial arc sweeps 0→value once on reveal (500ms); delta arrows fade in
after. *Reduced motion:* dial and bars render at final value instantly, deltas
shown as static text — the numbers carry all meaning regardless.

**Accessibility:** dial is `role="meter"` (`aria-valuenow/min/max` + label); the
strength/next-lift block is an `aria-live="polite"` region announced on each score.

---

## 5. Token visualizer

Makes "tokens" and "cost" tangible. Text splits into visible chips with a running
count and cost readout.

```
┌──────────────────────────────────────────────────────────┐
│  TOKEN VISUALIZER                                         │
│  Type or paste text — watch it split into tokens.        │
│                                                           │
│  ┌────────────────────────────────────────────────────┐  │
│  │ Draft a spec note on pump cavitation.              │  │  ← input
│  └────────────────────────────────────────────────────┘  │
│                                                           │
│  [Draft][ a][ spec][ note][ on][ pump][ cav][ itation][.] │  ← alternating chip tints
│                                                           │
│  ┌───────────────┬───────────────┬────────────────────┐  │
│  │  TOKENS  9    │  ~CHARS  38   │  EST. COST  $0.0001 │  │  ← mono readout, live
│  └───────────────┴───────────────┴────────────────────┘  │
│                                                           │
│  ▸ Notice "cavitation" costs 2 tokens — rare words split. │  ← teaching aside
└──────────────────────────────────────────────────────────┘
```

**Decisions & psychology**
- Tokens render as **discrete chips in two alternating tints** so word boundaries
  are unmistakable (tints derived from `--surface-sunken` / `--accent` at low
  opacity — both AA against chip text). → *Makes an abstract concept concrete;
  colorblind-safe because boundary = shape/gap, not just hue.*
- Count and cost update **live** as the learner types, in mono. → *Immediate
  feedback; direct cause→effect learning.*
- Cost is framed as understanding-the-economics, never as a scary meter. → *Respects
  the professional; supports governance learning goals.*

**Motion:** tokens pop in with a 20ms stagger + 0.96→1 scale. *Reduced motion:* all
chips appear at once, no scale/stagger. Count is an `aria-live="polite"` region.

> **⚠ Superseded in part by §5.1 below** — the readout section (count + cost) is
> redesigned per stakeholder feedback; the chip display and teaching aside stand.

---

## 5.1 Token visualizer — Revision R1: honest counting + cost comparison

**The flaw (caught by the stakeholder in live testing):** the chips come from an
illustrative display tokenizer, but the numeric count came from a *separate*
source (mock heuristic or live API) — and they disagreed, off by ~1, with no
explanation. Users **will** count the chips. On a screen whose entire purpose is
teaching what tokens are, a count that contradicts the visual is not a rounding
error — it's a credibility failure. Engineers are exactly the audience that
counts the chips. → *Psychology: trust is the substrate all the other motivation
mechanics run on; adult professionals detect and punish fake precision.*

**The governing rule: what you see is what you count.** The chip array is the
single source of truth for the primary number. `primaryCount === chips.length`,
always, by construction — the two can never disagree because they are the same
value.

### Revised readout section

```
┌──────────────────────────────────────────────────────────┐
│  [Draft][ a][ spec][ note][ on][ pump][ cav][ itation][.] │  ← chips (unchanged)
│                                                           │
│  ≈ 9 TOKENS · our illustrative split                     │  ← PRIMARY (mono, large)
│                                                           │
│  Claude actually counts: 10   ◈ why the difference?      │  ← SECONDARY (live mode only)
│                                                           │
│  ┌─ WHAT THIS TEXT COSTS TO SEND ────────────────────┐   │
│  │  Claude Haiku 4.5   ▓░░░░░░░░░  ~$0.00001          │   │
│  │  Claude Sonnet 4.6  ▓▓░░░░░░░░  ~$0.00003          │   │  ← cost comparison strip
│  │  Claude Opus 4.8    ▓▓▓░░░░░░░  ~$0.00005          │   │     (rows from config)
│  │  GPT-class model    ▓▓▓░░░░░░░  ~$0.00005          │   │
│  │                                                     │   │
│  │  AND IF IT WRITES THIS MUCH BACK…                   │   │
│  │  input  ▓▓          output ▓▓▓▓▓▓▓▓▓▓  ~5× more     │   │  ← output-costs-more viz
│  │  Prices per provider price sheets · verified 2026-07 │   │
│  └─────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘
```

### (a) Primary count — derived from the chips, labeled honestly

- Reads **"≈ 9 tokens · our illustrative split"** — mono, `--text-lg`. The `≈`
  and the label are permanent parts of the readout, not fine print. The number
  is literally `chips.length`.
- "Illustrative" is deliberate vocabulary: it tells an engineer *this is a
  teaching model, not the billing meter* — which is true, and disclosed
  approximation makes the tool more credible, not less. → *Trust through
  honesty; respects the audience's competence.*
- Count ticks with the M2 odometer mechanic on change (see
  [`motion.md`](./motion.md)). *Reduced motion:* snap.

### (b) Secondary live count — the mismatch as a designed teaching beat

- When live model counting is available, a second line appears:
  **"Claude actually counts: 10"** — `--ink-muted`, clearly subordinate to the
  primary, sourced from the real tokenizer API, debounced ~500ms so it visibly
  lags typing (which itself signals "this one phones home").
- **When N ≠ M** (the common case), the mismatch is *promoted, not hidden*: a
  quiet `◈ why the difference?` affordance appears beside it (`--accent`, never
  `--danger` — this is not an error). Expanding reveals a two-sentence teaching
  beat:
  > *"Every model splits text its own way — our split is a simplified teaching
  > model, Claude's is the real one, and GPT-class models split differently
  > again. **This is exactly why the same prompt costs different amounts on
  > different models.**"*
- On the first-ever mismatch per learner, the disclosure auto-expands once (then
  never again uninvited). → *The discrepancy becomes the curriculum: insight
  discovered at the moment of surprise lands harder than insight stated
  (generation effect). It converts the exact moment a skeptical engineer would
  lose trust into the moment the product proves it knows its subject.*
- When N = M, the secondary shows the matching number with no badge — a match is
  not the "success state," so it isn't celebrated.

### (c) Mock mode — no fake authority

- In mock mode the secondary line is **hidden entirely** (default). The primary
  count + "illustrative split" label is self-sufficient and fully honest.
- If a demo build must show the comparison row, it renders as
  **"Simulated model count: 10 · demo data"** in `--ink-subtle` with a dashed
  underline — visually unmistakable as not-real. Never a vendor's name attached
  to a number that vendor didn't produce. → *No fake authority — demos are where
  trust is formed, so the product never lies even there.*

### (d) Cost comparison strip — "what this text costs to send"

Live-updating panel beneath the readout (collapsible; expanded by default on
this screen only).

- **Rows: 3–4 models from a content-config file** — never hardcoded in UI code.
  Each row: model display name (mono `--text-xs`), a mini horizontal bar
  (progress-bar component track, `--accent` fill) scaled against the costliest
  row, and the computed input cost of the *current text*
  (`primaryCount × input price`), always displayed with a leading `~`. Rows sort
  by cost ascending. Bars settle per M7; costs tick per M2. *Reduced motion:*
  snap.
- **Config contract** (engineers implement the reader; content team owns values):

  ```json
  {
    "verified_at": "2026-07-01",
    "source": "provider public price sheets",
    "stale_after_days": 60,
    "models": [
      { "id": "claude-opus-4-8",   "label": "Claude Opus 4.8",
        "input_usd_per_mtok": 5.00, "output_usd_per_mtok": 25.00 },
      { "id": "claude-sonnet-4-6", "label": "Claude Sonnet 4.6",
        "input_usd_per_mtok": 3.00, "output_usd_per_mtok": 15.00 },
      { "id": "claude-haiku-4-5",  "label": "Claude Haiku 4.5",
        "input_usd_per_mtok": 1.00, "output_usd_per_mtok": 5.00 },
      { "id": "gpt-class",         "label": "GPT-class model",
        "input_usd_per_mtok": null, "output_usd_per_mtok": null }
    ]
  }
  ```

  Values above are illustrative-of-shape; **the deployed file's numbers must be
  verified against provider price sheets at content-release time** and
  `verified_at` updated then. The strip footer always prints "Prices per
  provider price sheets · verified {date}". If `today − verified_at >
  stale_after_days`, the footer swaps to "⟳ prices may have changed — verified
  {date}" (`--ink-muted`); the strip stays functional. Rows with `null` prices
  don't render. → *Same honesty contract as the count: visible provenance + a
  freshness stamp is what lets an engineer trust a number.*
- **Cross-model caveat baked in:** a one-line footnote under the rows — "counted
  with our illustrative split; each model's real tokenizer differs (see ↑)" —
  closing the loop with the teaching beat in (b).
- **Output-costs-more visualization:** a paired-bar element — a short `input`
  bar and an `output` bar drawn at input-length × ratio, labeled "~{ratio}×
  more". The ratio is **computed per model from the config**
  (`output_usd_per_mtok / input_usd_per_mtok`), shown for the currently
  highlighted row (default: first row). The caption template is "output tokens
  typically cost ~{ratio}× input" — the ~5× figure appears only because current
  config values yield it; **never a hardcoded 5**. Sub-caption: "long answers
  cost more than long questions — a reason to ask for concise output." →
  *Cost mechanics made concrete inside a sandbox = the governance module's core
  lesson landing early; utility value (relevance to real procurement/usage
  decisions) is a primary adult-learning motivator.*

### States

| State | Primary | Secondary | Cost strip |
|---|---|---|---|
| Empty input | "— tokens · type to see the split" | hidden | zeroed bars, prices shown |
| Typing (live) | ticks per keystroke (150ms debounce) | lags ~500ms | recomputes with primary |
| Mock mode | normal | hidden (or "Simulated…" demo variant) | normal (config prices are real) |
| Live, N = M | normal | matching number, no badge | normal |
| Live, N ≠ M | normal | number + `◈ why the difference?` | normal + footnote link |
| Config stale | normal | normal | freshness warning in footer |
| Config missing/invalid | normal | normal | strip hidden entirely (never guess prices) |

### Both themes & accessibility

- All new text sits on already-verified pairings: primary `--ink` (14.1 / 12.0:1),
  secondary `--ink-muted` (6.4:1 both themes), footer `--ink-subtle` (5.2:1+),
  bars `--accent` on `--surface-sunken`. No new colors introduced.
- The disclosure is a `<button aria-expanded>`; the cost strip is semantically a
  table (screen readers get model/cost pairs); the count remains an
  `aria-live="polite"` region announcing "approximately 9 tokens".
- Dark theme: cost-strip bar tracks keep a hairline `--border` so the scale
  reads on `--surface`.

### Motion (ties to motion.md)

Count/cost tick = **M2** odometer · bar fills = **M7** settle · chips = **M8**
stagger · disclosure expand = 200ms `--ease-standard` height+fade · the
first-mismatch auto-expand uses the same, once. *Reduced motion:* all snap;
disclosure toggles instantly, auto-expand becomes a statically visible callout.

---

## 6. XP / progress header

Persistent competence + progress signal (see §0 frame).

```
  ▚ SCAFFOLD   ● Prompting track    Lv.4  ▓▓▓▓▓▓▓▓░░ 1,840 / 2,200 XP
                                    🔥 present 5 days · +3 today
```

**Decisions & psychology**
- **Level + XP-to-next bar** always visible; the bar is intentionally shown as
  "1,840 / 2,200" (part-full, partway up the next level) rather than resetting to
  empty each level. → *Endowed-progress + goal-gradient — a bar that's already 80%
  toward the next level pulls hard.*
- The streak is labeled **"present 5 days · +3 today"** — it counts and rewards
  days you *showed up* and never displays a broken/red "you lost your streak"
  state. Miss a day and it simply shows your presence tally and today's gain; the
  count of active days may pause but is never punished or zeroed with shame. →
  *Non-punitive streak: reward presence, never shame absence (explicit stakeholder
  requirement).*
- XP counts **up** with a tick animation on gain (fires from anywhere — quiz, drill,
  lesson). → *Immediate reward; competence made visible.*

**Motion:** numerals count up, bar fills over 320ms on XP gain. *Reduced motion:*
snap to final number/width. XP total is an `aria-live="polite"` region.

---

## 7. Team-build companion panel *(relatedness engine)*

Collective team XP literally **constructs a structure** the team chose
(building / bridge / train station). Built from layered SVG geometry + Framer
Motion — **no custom illustration**: beams, floor plates, deck segments,
scaffolding poles, a crane. Pieces assemble as team XP crosses stage thresholds.

```
┌────────────────────────────┐        Art = layered SVG primitives:
│  TEAM BUILD                │          • vertical scaffold poles (lines)
│  "Kingsway Bridge"         │          • horizontal beams / deck segments (rects)
│                            │          • floor plates / piers (rects)
│        ╭─┴─╮  crane        │          • diagonal braces (lines)
│     ┌──┼───┼──┐            │          • a crane that swings a piece into place
│     │  scaffold │          │            on each stage-up
│  ═══╪═══╪═══╪═══╪═══  deck  │
│  ▟▙ ▟▙ ▟▙ ▟▙ ▟▙ piers      │
│                            │
│  STAGE 3 of 6 · "Deck"     │        Team, not solo:
│  ████████░░░░  62% to next │          "Deck" unlocks when the TEAM crosses
│  Team XP 12,480 / 14,000   │          the collective threshold, not you.
│                            │
│  +420 team XP today         │
│  ▸ You added 180 of it      │  ← individual contribution surfaced
└────────────────────────────┘
```

### Build stages (6) — a bridge example

| # | Stage | What assembles | Reads as |
|---|---|---|---|
| 0 | **Quiet site** (idle) | Ground line, 2 survey stakes, a folded plan, one idle scaffold pole. Everything present, tools tidy, low warm light. | "site before shift start" — calm & ready, **never** sad/broken |
| 1 | **Groundworks** | Foundation piers appear along the span | breaking ground |
| 2 | **Falsework** | Scaffold poles + braces rise between piers | structure taking shape |
| 3 | **Deck** | Horizontal deck segments span pier-to-pier | it's becoming a bridge |
| 4 | **Superstructure** | Towers / trusses + cabling lift above the deck | ambition, height |
| 5 | **Fit-out** | Railings, lamp posts, road markings, crane still on site | nearly usable |
| 6 | **Opened** | Crane departs, lights on, a small pennant; gentle one-time celebration | done — collective achievement |

*(Building and train-station variants reuse the same primitive kit: poles, plates,
beams, a crane — only the target silhouette differs.)*

### The idle "quiet site" state — designed against sadness
The stakeholder is explicit: idle must read **"quiet site," never "sad/sick."** So
the idle state is a *tidy, ready* jobsite at rest, warmly lit — not a wilting
plant, not a greyed-out ruin, not a frown. Tools are stowed, the plan is laid out,
the light is warm. Message copy: "Site's ready when the team is." → *Relatedness
without guilt; absence is neutral-positive, matching the non-punitive streak.*

**Decisions & psychology**
- The structure is **the team's**, and stage-ups trigger on the *collective*
  threshold. → *SDT relatedness — my work visibly helps the group; social
  interdependence is a top adoption driver in workplace cohorts.*
- **Your** contribution is surfaced ("you added 180 of it") beneath the team total.
  → *Competence + accountability without competition-shaming; individual efficacy
  inside a shared goal.*
- **"62% to next stage" bar** is always shown partway, never reset to zero. →
  *Goal-gradient + endowed progress on the collective goal.*
- A new piece **settling into place** on stage-up is the reward animation — physical,
  earned, satisfying, adult (a beam craned into position, not confetti). →
  *Immediate reward that fits the engineering brand.*

**Motion:** *beam settle* — new SVG piece translates ~16px down + fades in over
600ms `--ease-emphasized`; crane arm swings once. Optional ultra-subtle idle sway
on scaffold poles (≤2px, 6s loop) conveys "living site." *Reduced motion:* new
pieces appear at final position (opacity only, ≤100ms); **idle sway is removed
entirely**; stage-up celebration is a static state change + a toast.

**Accessibility:** the panel exposes a text summary ("Kingsway Bridge, stage 3 of
6, Deck, team 62% to next stage") as its accessible name; stage-ups announce via
`aria-live="polite"`. The build is decorative-augmenting — all progress info also
exists as text, so screen-reader users lose nothing.

---

## Screen-to-law traceability

| Screen | Progress visible | Feedback immediate | Next action obvious |
|---|---|---|---|
| Path | track % rings, node states | node completion ✔ | orange **Resume** on current node |
| Lesson | "3 of 9" bar | — (teaching) | single **Next** button |
| Quiz | XP on award | check → why, instantly | **Continue** / **Try again** |
| Drill | PQS dial + best-so-far + deltas | judge scores each run | **Refine ▸** to next rep |
| Tokens | live count/cost | updates per keystroke | (exploratory sandbox) |
| Header | level + XP bar (always) | XP tick on gain | — (persistent chrome) |
| Team build | stage bar (always) | piece settles on stage-up | contribute via any task |
