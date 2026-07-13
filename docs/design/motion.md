# Scaffold — App-Wide Ambient Motion Spec

> Response to stakeholder feedback (Rob, Lesson 1 review): *"I wonder if just even
> a few slight moving elements will help drive the point home."* This spec adds
> life across the app without violating the system's own laws — drawn-not-decorated,
> orange = act, professional-never-cartoon — or its accessibility contract.
> Durations/easings reference [`tokens.css`](./tokens.css) motion tokens.

---

## 1. Motion doctrine (the rules every item below obeys)

1. **Motion means something.** Every movement communicates state, progress, or
   attention — never decoration for its own sake. The construction voice: pieces
   *settle into place* (decelerate, one critically-damped settle), they never
   bounce like toys.
2. **One ambient region per viewport.** At most one place on screen may loop
   continuously, and it is always the peripheral **team-build panel** — never the
   reading/working column. *(Attention is a budget; looping motion adjacent to
   prose measurably degrades reading comprehension.)*
3. **Quiet during work.** All ambient loops pause while the learner is typing
   (drill editor, token visualizer input focused) and resume ~3s after blur.
   The site goes quiet when you pick up your tools — thematically perfect and
   attention-correct.
4. **Orange still means act.** No ambient element uses `--highlight`. Motion may
   *point at* the orange action (the breathing node) but never competes with it.
5. **Reduced motion is a first-class build target.** Every item states its
   `prefers-reduced-motion` fallback; the global kill-switch in `tokens.css`
   backstops all of it. No loop ever runs under reduced motion.
6. **Performance floor:** animate `transform` and `opacity` only (compositor-
   friendly); no layout-triggering properties; ambient SVG loops via CSS/Framer
   Motion `animate` with `will-change` hints, ≤ 2% CPU idle budget.

**The marketing frame (Rob asked for it explicitly):** demos are won by two kinds
of moments — the *"it's alive"* first impression (ambient site life) and the
*"look what I got"* shareable beat (score reveal, blueprint stamp, stage-up).
Adoption inside an engineering firm spreads by a learner rotating their monitor
toward a colleague. Every item below is scored partly on "would someone show
this to the person at the next desk."

---

## 2. Motion catalog

Each item: what moves · trigger · timing · psychology · marketing/adoption
argument · reduced-motion fallback.

### M1 — Next-node breathing (learning path) ★ MVP
- **What moves:** the single current path node (the orange "YOU ARE HERE" node)
  carries a slow breathing glow — box-shadow spread oscillates 0→6px at ~8%
  opacity of `--highlight`, scale 1→1.015, over a 3.2s loop, `--ease-standard`.
  Only ever one node; the loop is subtle enough to be invisible while reading
  the node's own text.
- **Trigger:** node is the learner's next action and the path screen is idle.
- **Timing:** 3.2s loop (slow enough to read as "alive," not "urgent").
- **Psychology:** *attention direction* — a single isolated moving element in a
  static field captures orientation reflexively (Von Restorff / pop-out effect),
  making "next action obvious" literal; feeds the *goal-gradient* pull toward
  the near reward.
- **Marketing:** the demo reads as "the app knows exactly where I am" — the
  strongest 5-second first impression on the path screen.
- **Reduced motion:** static state — node keeps a fixed 3px `--highlight` glow
  at 12% opacity + the existing "YOU ARE HERE" tag. No pulse.

### M2 — XP tick-up + header bar settle ★ MVP
- **What moves:** on any XP gain, header numerals count up (odometer-style,
  digits translate vertically), the XP bar fills to its new width with
  `--ease-emphasized` and one critically-damped settle (≤2px overshoot — a
  beam settling, not a rubber ball), and a `+40 XP` chip floats up 12px and
  fades from the earning element.
- **Trigger:** XP awarded anywhere (quiz, drill, lesson complete).
- **Timing:** chip 400ms; count-up + bar `--motion-slow` (320ms), start 100ms
  after the chip so the eye travels source → header.
- **Psychology:** *reward salience + immediate feedback* — the Mavis Beacon
  loop needs the reward to be *seen* landing; the source→header travel teaches
  the causal link "this action fills that bar" (endowed progress made visceral).
- **Marketing:** every single demo interaction produces a visible payoff; this
  is the metronome of the whole gamification pitch.
- **Reduced motion:** numerals and bar snap to final values; the `+40 XP` chip
  appears statically for 1.5s then hides (opacity only).

### M3 — Score reveal cascade (prompt drill) ★ MVP
- **What moves:** on judge return: dial arc sweeps 0→value (500ms, once,
  `--ease-emphasized`), then the four rubric bars fill left→right with a 60ms
  stagger, then delta arrows (`▲ +14`) fade in, then the strength/next-lift
  text slides up 8px + fades in. Total choreography ≈ 1.1s.
- **Trigger:** judge score received.
- **Timing:** dial 500ms → bars 4×(240ms, 60ms stagger) → deltas 150ms →
  coaching text 200ms.
- **Psychology:** *competence made ceremonial* — sequencing the reveal (headline
  → detail → growth → coaching) controls cognitive load and ends the moment on
  the actionable coaching line, not the raw number; the delta landing *after*
  the score reframes it as progress, which is the anti-deflation design.
- **Marketing:** THE screenshot/screen-share moment of the product — "an AI
  graded my prompt and showed me exactly how to get better." This is the clip
  that sells seats.
- **Reduced motion:** everything renders at final state simultaneously; the
  numeral, bars, deltas, and text carry all meaning statically.

### M4 — Ambient site life (team-build panel idle) ★ MVP
> **Revised per stakeholder review 2026-07-12:** the whole-structure crane slew
> read as the crane *tilting/broken* in review. The crane structure (mast + jib)
> is now fully static; a gentle chain/hook sway replaces the slew as layer 1.
- **What moves (three layers, all within the panel only):**
  1. *Chain sway (replaces crane slew):* the hoist chain + hook swing as a
     small pendulum from their attachment point on the jib — ±2–3° over an ~8s
     period with ease-in-out turnarounds (reads as hanging weight settling,
     not ticking), plus an optional ≤1–2px vertical hook drift. The rotation
     origin is exactly the jib attachment point so the motion can never read
     as the structure tilting. The crane structure itself never moves.
  2. *Blueprint grid drift:* the faint background grid (8% opacity lines on the
     panel ground) pans diagonally 12px over 60s, looping seamlessly — the
     living-drawing feel.
  3. *Survey glint:* every 45–90s (randomized), a single 300ms specular sweep
     crosses one built element — the site catching light.
- **Trigger:** panel idle. **Pauses** while any text input is focused (rule 3)
  and stops entirely at stage 6 "Opened" (the site is finished; lights stay on
  statically).
- **Psychology:** *social presence / relatedness* — a subtly living structure
  reads as "the team is here, the project is real"; motion in the periphery
  sustains ambient awareness without stealing foveal attention (peripheral
  vision is motion-sensitive but low-detail, so slow + small is enough).
- **Marketing:** this is the "it's alive" moment Rob is asking for — the thing a
  learner physically shows a colleague. A static panel screenshots well; a
  breathing site *demos* well. Highest shareability per pixel in the app.
- **Reduced motion:** all three layers removed entirely (this was already the
  §7 contract in `learner-ui.md`). The panel is a still illustration; stage
  changes announce via text + toast.

### M5 — Blueprint stamp (module complete) ★ MVP
- **What moves:** on completing a module, a circular technical-drawing stamp
  (SVG: double ring, mono ALL-CAPS text "MODULE COMPLETE · +120 XP", slight
  8° rotation like a real hand stamp) scales 1.15→1.0 with one settle + fades
  in over 400ms, holds 1.2s, then shrinks into the path node it completed
  (which gains its permanent ✔). A 2px paper-tone ripple ring expands once
  behind it.
- **Trigger:** module completion.
- **Timing:** in 400ms `--ease-emphasized`, hold, out 300ms toward the node.
- **Psychology:** *reward salience with adult ceremony* — the engineering
  world's own celebration artifact (a drawing getting stamped APPROVED) instead
  of confetti; ritualizing completion strengthens the habit loop's reward
  phase without infantilizing.
- **Marketing:** brand-distinctive and instantly screenshot-able — no other
  learning product celebrates with a drawing stamp. It's the moment that makes
  Scaffold look like it was designed *for engineers*.
- **Reduced motion:** stamp appears at final size/position (opacity only,
  ≤100ms), no ripple, no travel; hold + hide on a timer.

### M6 — Player screen-transition choreography
- **What moves:** within the lesson/quiz/drill player, the outgoing content
  column translates up 8px + fades out (150ms, `--ease-in`), the incoming
  column translates up from +8px + fades in (200ms, `--ease-standard`, 60ms
  overlap). Header and build panel never move — they are the fixed site office;
  only the work changes. The in-lesson progress bar increments during the
  overlap (per M7).
- **Trigger:** next/back within a module; route changes between screens.
- **Psychology:** *continuity + perceived progress* — a directional wipe encodes
  "forward through the material," reducing the re-orientation cost of each new
  screen (cognitive-load management); persistent chrome anchors spatial memory.
- **Marketing:** the app feels engineered and fluid in the first 30 seconds of
  a demo — transition quality is a proxy buyers use for overall build quality.
- **Reduced motion:** instant swap (opacity crossfade ≤100ms max, no translate).

### M7 — Progress-bar physics settle (all bars)
- **What moves:** any progress bar fill animates to new width with
  `--ease-emphasized` and a single ≤2px settle; a one-time 200ms leading-edge
  glint (lighter tint sweep at the fill's tip) marks where the new progress
  landed. Applies to: in-lesson bar, track rings, team stage bar, roster bars.
- **Trigger:** value change.
- **Timing:** `--motion-slow` (320ms) + 200ms glint.
- **Psychology:** *perceived progress / goal-gradient* — the eye is drawn to the
  exact increment gained, making even +3% feel like an event; consistent settle
  physics system-wide builds the "everything in this product clicks into place"
  feel.
- **Marketing:** low-key but compounding — progress feels *earned and physical*
  in every clip.
- **Reduced motion:** snap to final width, no glint (the paired numeral label
  is always the primary channel).

### M8 — Token chip stagger (token visualizer) *(already specced — retained)*
- **What moves:** chips fade+scale 0.96→1 in sequence, 20ms stagger; count and
  cost readouts tick (shares M2's odometer mechanic).
- **Trigger:** text input change (debounced 150ms).
- **Psychology:** *concept made concrete* — text visibly *becoming* tokens is
  the lesson; the stagger is the teaching, not decoration.
- **Marketing:** consistently the most-shown feature in AI-literacy demos —
  "watch your sentence split."
- **Reduced motion:** all chips render at once; counts snap.

### M9 — Stage-up crane sequence (team build) *(extends existing beam-settle)*
- **What moves:** on a team stage threshold: crane slews to position (600ms),
  hook lowers with the new SVG piece (400ms), piece settles into place
  (existing 600ms beam-settle), nearby scaffold poles flex 1px once, stage
  label increments with the M2 odometer, toast fires. Total ≈ 1.8s, plays at
  most once per session per stage (later viewers get the settled state + toast).
- **Trigger:** collective team XP crosses a stage threshold.
- **Psychology:** *relatedness reward* — the group's collective effort produces
  a witnessed, physical construction event; scarcity (rare trigger) keeps it a
  genuine event rather than noise.
- **Marketing:** the money shot for the *team* pitch — "your whole department
  literally builds this together." Sells to the buyer, not just the learner.
- **Reduced motion:** piece appears at final position (opacity ≤100ms), no
  crane choreography; toast + text announcement carry the event.

### M10 — Interactive micro-motions (buttons, cards, options)
- **What moves:** buttons translateY(1px) on press (existing); interactive
  cards lift to `--elev-2` + translateY(-1px) on hover over `--motion-fast`;
  quiz options tint-fill on select over 120ms; toasts slide+fade per
  `components.md`.
- **Trigger:** hover/press/select.
- **Psychology:** *immediate feedback at the muscle level* — sub-150ms responses
  make the interface feel like a tool with good action, the physical-feedback
  analog of the Mavis Beacon keystroke response.
- **Marketing:** table stakes for "premium," conspicuous when absent.
- **Reduced motion:** state changes remain (color/elevation) with ≤0.01ms
  transition — instant but still visible.

### Explicitly rejected
- **Streak-flame flicker / any header ambient loop** — violates rule 2 (the
  header borders reading content on every screen) and risks cartoon drift.
- **Parallax scrolling, floating particles, gradient animation** — decoration
  without meaning; off-brand (drawn, not decorated).
- **Looping attention-getters on the orange CTA itself** (spin, shake, bounce) —
  orange already means act; animating it reads as nagging. M1's breathing is on
  the *node context*, at whisper volume, and is the ceiling.

---

## 3. Ranking — impact per effort

Effort: XS (< ½ day) · S (≈ 1 day) · M (2–3 days) · L (≈ 1 wk).
Impact folds in learner motivation + demo/marketing value.

| Rank | ID | Item | Effort | Impact | ★ MVP pass |
|---|---|---|---|---|---|
| 1 | M2 | XP tick-up + bar settle | S | Very high — every interaction pays off visibly | ★ |
| 2 | M1 | Next-node breathing | XS | High — "next action" made literal, 5-sec demo win | ★ |
| 3 | M3 | Score reveal cascade | S | Very high — the product's signature shareable moment | ★ |
| 4 | M5 | Blueprint stamp | S | High — brand-defining celebration, cheap SVG | ★ |
| 5 | M4 | Ambient site life | M | Very high — the "it's alive" ask, top shareability | ★ |
| 6 | M7 | Progress-bar settle | XS | Medium — compounding polish, one shared component |
| 7 | M10 | Interactive micro-motions | XS | Medium — premium feel, mostly CSS |
| 8 | M6 | Screen-transition choreography | S | Medium — demo fluidity |
| 9 | M8 | Token chip stagger | XS | Medium — already specced, retained |
| 10 | M9 | Stage-up crane sequence | M | High but rare-trigger — ship after M4's rig exists |

**Recommended MVP motion pass (wave 1):** M2, M1, M3, M5, M4 — approximately
one sprint of one engineer, given the SVG build-panel layers already exist.
M7 and M10 are near-free riders if the same engineer touches those components;
include them opportunistically. M9 reuses M4's crane rig — natural wave 2.

---

## 4. Implementation notes for engineers

- All timings/easings come from `tokens.css` (`--motion-*`, `--ease-*`); the
  odometer, settle, and glint behaviors should be built once as shared
  primitives (Framer Motion variants) and reused (M2/M7/M8/M9 share them).
- Ambient loops (M4) must run on `requestAnimationFrame`-driven Framer Motion
  or CSS animation — no JS timers per frame; respect `document.hidden` (pause
  when tab is unfocused) to keep the idle CPU budget.
- The global reduced-motion kill-switch in `tokens.css` is the backstop, but
  M1/M4/M9 need **logic-level** disabling too (don't mount the loop at all
  under `matchMedia('(prefers-reduced-motion: reduce)')`) — a 0.01ms "loop" is
  still a running animation.
- Every celebratory item (M3, M5, M9) must also emit its `aria-live="polite"`
  text equivalent, per the accessibility standards in `design-system.md` §7.
