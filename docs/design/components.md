# Scaffold — Component Inventory

> The reusable kit engineers build once and compose everywhere. Every component
> consumes semantic tokens ([`tokens.css`](./tokens.css)) — **no hardcoded hex** —
> so both themes and per-tenant branding work for free. States listed as
> default / hover / focus / active / disabled. Dark-theme notes call out where the
> two themes must diverge (chiefly: dark leans on borders + surface-steps because
> shadows barely register on dark grounds).

**Universal rules (apply to every interactive component)**
- Focus: `:focus-visible` shows the double ring from `tokens.css`
  (`0 0 0 2px var(--ground), 0 0 0 4px var(--focus)`). Never removed.
- Min target 44×44px. Disabled uses `--ink-disabled` + `cursor: not-allowed`,
  `aria-disabled`, and is skipped in tab order only when truly inert.
- State is never signaled by color alone — always icon/text/shape too.
- All transitions use `--motion-fast`/`--motion-base` + `--ease-standard`; all
  respect the global reduced-motion kill-switch.

---

## 1. Button

Variants: **primary** (accent fill), **highlight** (orange — the *one* next
action; use sparingly), **secondary** (outline), **ghost** (text only), **danger**
(destructive, rare).

| State | Primary | Highlight | Secondary | Ghost |
|---|---|---|---|---|
| default | `--accent` bg / `--on-accent` | `--highlight-strong` bg / `--on-highlight` | transparent, `--border-strong` outline, `--accent` text | `--accent` text, no bg |
| hover | `--accent-hover` bg | brightness −6% | `--surface-sunken` bg | `--surface-sunken` bg |
| focus | + double focus ring | + double ring | + double ring | + double ring |
| active | translateY(1px), no shadow | translateY(1px) | inset tint | inset tint |
| disabled | `--surface-sunken` bg / `--ink-disabled` | same | `--border` outline / `--ink-disabled` | `--ink-disabled` |

- Radius `--radius-md`; padding `--space-2` `--space-4`; label `--text-sm`/`--text-base`
  weight 600. Icon+label uses `--space-2` gap.
- **Only one highlight button per view** — it *is* the "obvious next action." Enforce
  in review.
- Dark: primary keeps `--elev-1`; on dark this is faint, so the fill contrast does
  the work — fine, it's a solid color block.

## 2. Card

Container for lessons, quiz, drill panels, KPIs.

- default: `--surface` bg, `--radius-lg`, padding `--space-6`, `--elev-1`.
- **Dark note:** add `1px solid var(--border)` — the shadow nearly vanishes on
  `--ground`, so the hairline provides the edge. (Light may also carry the hairline
  for crispness but relies mainly on shadow.)
- Interactive card (path node, track card): hover → `--elev-2` + 1px lift; focus →
  double ring; active → settle back to `--elev-1`. Non-interactive cards get no
  hover.
- Section label inside a card: mono, `--text-2xs`, ALL-CAPS, `--ink-subtle`,
  letter-spacing 0.08em.

## 3. Progress bar

Used for: within-lesson, XP-to-next (header), team-build stage, roster rows.

- Track: `--surface-sunken`, `--radius-pill`, height 8px (12px for the header/build
  hero). Fill: `--accent` (XP header uses `--xp`; team build uses `--accent`).
- Always shows a value label alongside ("1,840 / 2,200", "62%"). `role="progressbar"`
  + `aria-valuenow/min/max`.
- **Never renders fully empty at start** where an endowed-progress context applies
  (tracks, levels, team stage) — seed a small initial fill. *(Endowed-progress /
  goal-gradient.)*
- Fill animates width over `--motion-slow` on gain. Reduced motion: snap to width.
- Dark: same tokens; fill on `--surface-sunken` keeps ≥3:1 boundary.

## 4. Score dial (Prompt Quality Score)

Radial 0–100 meter for the drill.

- SVG ring: track `--surface-sunken`, arc color **bands by value** — <50
  `--highlight-ink` (amber, coaching not alarming), 50–79 `--accent`, 80+ `--success`.
  Center numeral `--text-2xl` weight 700 `--ink`, "/100" in `--ink-muted`.
- `role="meter"`, `aria-valuenow/min/max`, `aria-label="Prompt Quality Score"`.
- States: idle (empty track, "—" numeral) / revealing (arc sweeps 0→value 500ms once)
  / settled. Delta badge (`▲ +14`) in `--success` fades in after sweep.
- Reduced motion: render arc at final value instantly; numeral is primary channel.
- Dark: identical band logic; all three band colors verified AA on `--surface`.
- Paired always with per-dimension **mini progress bars** (component #3) — the dial
  is the headline, the bars are the actionable detail. *(Competence: visible,
  legible growth.)*

## 5. Streak chip ("presence chip")

- Pill, `--surface-sunken` bg, flame icon in `--highlight`, label mono `--text-xs`
  `--ink`: "present 5 days".
- **No broken/lost state.** There is no red, no crack, no zeroing-with-shame variant.
  If a day is missed, it simply shows the current presence tally + today's gain.
  *(Non-punitive streak — reward presence, never shame absence.)*
- States: default / hover tooltip ("You've shown up 5 of the last 7 days") / focus
  ring. Not disable-able.
- Dark: flame `--highlight` on `--surface-sunken` stays legible; label switches with
  theme ink automatically.

## 6. Badge

Earned achievements / track completion marks.

- Shape: rounded square `--radius-md`, `--surface` bg, `--border` ring, centered
  glyph. Earned: glyph in `--accent` or `--xp`, subtle `--elev-1`. Locked: glyph +
  ring in `--ink-disabled`, no fill (clearly "not yet," not "denied").
- States: earned / locked / just-earned (one-time settle animation, 600ms, reduced
  motion → static). Hover/focus → tooltip with name + how it was earned.
- Never uses `--danger`. Locked reads as opportunity. *(Non-punitive; competence
  signaling.)*
- Dark: earned badges add a hairline `--border` so they don't float on `--ground`.

## 7. Toast / notification

Ephemeral confirmations: XP gained, badge earned, team stage-up.

- `--surface` bg, `--elev-3`, `1px solid var(--border)` (essential in dark),
  `--radius-lg`, leading icon, `aria-live="polite"`. Auto-dismiss ~4s, pausable on
  hover/focus, manual close.
- Tone variants: success (`--success` icon), info (`--accent` icon), celebrate
  (`--xp`/`--highlight` icon for team stage-up). **No error-shame toasts** for
  learner inactivity.
- Enter: slide+fade `--motion-base`. Reduced motion: fade only, no slide.
- Focusable close; stack max 3, older ones collapse.

## 8. Text input / textarea

Quiz-free-text, the drill prompt editor, token-visualizer input.

- default: `--surface-sunken` bg, `1px solid var(--border-strong)` (3:1), `--ink`
  text, `--radius-md`, padding `--space-3`.
- hover: border → `--accent`. focus: double ring + border `--accent`. disabled:
  `--surface` bg, `--ink-disabled`, dashed hairline. error: `--danger` border + icon
  + message (reserved for real errors like empty submit — never for a low score).
- Drill editor variant: shows live **token count** (mono `--text-2xs`, `--ink-subtle`)
  and the primary run button inline.
- Dark: same tokens; `--border-strong` (#5A7089) keeps the 3:1 outline.

## 9. Radio / checkbox option (quiz)

- Row: `--surface` card, `--border` hairline. Selected: `--accent` ring + filled
  indicator + `--surface-sunken` tint. Correct (post-check): `--success` ring + ✔.
  Incorrect: neutral `--ink-muted` ring + ◈ (never a red X). Focus: double ring on
  the row.
- Whole row is the target (≥44px). Group is a proper `radiogroup`/checkbox set.
- *(Non-punitive feedback; color never the only signal.)*

## 10. Token chip (visualizer)

- Inline chip, `--radius-sm`, `--text-sm` mono, alternating tints: even →
  `--surface-sunken`, odd → `--accent` @ ~14% over surface. Both keep AA with `--ink`.
- Boundary conveyed by gap + tint alternation (not hue alone) → colorblind-safe.
- Enter: fade+scale 0.96→1, 20ms stagger. Reduced motion: appear at once.

## 11. Header / app bar

- `--surface` bg, bottom `1px solid var(--border)`, sticky. Holds logo slot
  (tenant-swappable), track label (mono), level, XP progress bar (#3), presence chip
  (#5), theme toggle, account menu.
- Theme toggle sets `data-theme` on `:root`; persists to storage; respects OS default
  when unset. Focus ring on every control.

## 12. Team-build panel *(composite — see learner-ui §7)*

- Not a primitive: composes SVG build layers + progress bar (#3) + toast (#7) on
  stage-up + a text summary for a11y. Documented fully in `learner-ui.md`.
- States: idle "quiet site" / stage 1–5 building / stage 6 complete. Reduced motion
  removes idle sway and piece-settle translate (opacity-only). Exposes an accessible
  text name and `aria-live` stage announcements.

---

### Build order suggestion for engineering
1. Tokens + theme switch + focus utility (foundation).
2. Button, Card, Text input, Progress bar (unblock every screen).
3. Radio/checkbox option, Toast, Streak/presence chip, Badge.
4. Score dial, Token chip (the two specialized-but-simple SVG pieces).
5. Header, then the composite Team-build panel last.
