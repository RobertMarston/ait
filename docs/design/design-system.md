# Scaffold — Design System

> The foundation spec. Brand direction, dual-theme palette (with measured WCAG
> ratios), type, space, elevation, motion, and accessibility standards. Every
> token defined here is expressed in code in [`tokens.css`](./tokens.css).

---

## 1. Brand direction

**Scaffold** trains working engineers to use AI well. The name carries the
double meaning at the heart of the product: *instructional scaffolding* (support
that's deliberately removed as competence grows) and *construction scaffolding*
(the team literally builds a structure out of collective XP).

The visual language borrows from **technical drawing and site documentation** —
the world our learners already live in. Not a cartoon jobsite; a well-kept
drawing set.

**Design principles**

1. **Drawn, not decorated.** Blueprint-blue line, warm paper ground, monospace
   annotation labels. Structure reads as *engineered*, which signals respect for
   an engineering audience (counters the "infantilizing gamification" risk the
   stakeholder flagged).
2. **The page is a worksite.** Progress is a structure under construction and is
   always visible. UI chrome stays quiet so the *work* and the *build* are the
   loudest things on screen.
3. **Orange means "act."** Safety-orange is reserved for the single next action
   and for earned-progress moments. If everything is orange, nothing is — its
   scarcity is what makes "what do I do next" obvious.
4. **Comfortable high contrast.** 15-minute sessions. We never pair pure black on
   pure white; grounds are warm paper / deep navy, ink is softened. Target body
   contrast lands in the 6–14:1 band — clearly legible, never glaring.
5. **One token system, many tenants.** Everything is semantic (`--accent`, not
   `--blue`) so a client's brand palette and logo drop in without touching
   component code. See §8.

---

## 2. Color palette

Two first-class themes. Every text pairing below lists its **measured contrast
ratio** (WCAG 2.1 relative-luminance formula). Thresholds: **4.5:1** normal body
text, **3:1** large text (≥18.66px bold / ≥24px regular) and meaningful UI
boundaries. Disabled controls are exempt by spec and intentionally sit lower.

Grounds and ink are deliberately *off* pure black/white to reduce glare fatigue.

### 2.1 Light theme ("Paper")

| Role | Token | Hex | Notes |
|---|---|---|---|
| Ground (page) | `--ground` | `#F4EFE6` | warm paper |
| Surface (cards) | `--surface` | `#FBF8F2` | raised paper |
| Surface sunken (wells, inputs) | `--surface-sunken` | `#EDE7DB` | inset |
| Primary ink | `--ink` | `#16283C` | deep navy, not black |
| Muted ink | `--ink-muted` | `#4E5D6C` | secondary text |
| Subtle ink (mono labels) | `--ink-subtle` | `#5A6A78` | annotations |
| Hairline border | `--border` | `#D8D0C2` | decorative dividers |
| Strong border (controls) | `--border-strong` | `#74828F` | input outlines |
| Accent (blueprint blue) | `--accent` | `#2C5F8A` | interactive/primary |
| Accent hover | `--accent-hover` | `#234E73` | darker press |
| On-accent | `--on-accent` | `#FBF8F2` | text/icon on accent fill |
| Highlight (safety orange) | `--highlight` | `#E8622C` | fills, icons, "act" |
| Highlight fill (button) | `--highlight-strong` | `#C8501F` | orange button bg |
| Highlight ink (orange text) | `--highlight-ink` | `#B5461A` | accessible orange text |
| On-highlight | `--on-highlight` | `#FFFFFF` | text on orange button |
| Success | `--success` | `#2E7D52` | correct, complete |
| Danger | `--danger` | `#B23A2E` | error (never used to shame) |
| XP / progress gold | `--xp` | `#C98A2B` | XP counters, level marks |
| Focus ring | `--focus` | `#2C5F8A` | keyboard focus |

**Measured contrast — Light**

| Pairing | Ratio | Passes |
|---|---|---|
| `--ink` on `--surface` | **14.12:1** | AA + AAA body |
| `--ink` on `--ground` | **13.07:1** | AA + AAA body |
| `--ink-muted` on `--surface` | **6.38:1** | AA body |
| `--ink-subtle` on `--surface` | **5.26:1** | AA body |
| `--accent` on `--surface` | **6.37:1** | AA body |
| `--on-accent` (#FBF8F2) on `--accent` fill | **6.37:1** | AA body |
| `#FFFFFF` on `--accent` fill | **6.75:1** | AA body |
| `--highlight-ink` on `--surface` | **5.14:1** | AA body |
| `--on-highlight` on `--highlight-strong` fill | **4.54:1** | AA body |
| `--success` on `--surface` | **4.75:1** | AA body |
| `--danger` on `--surface` | **5.60:1** | AA body |
| `--xp` on `--ground` | **5.92:1** | AA body |
| `--focus` on `--ground` (UI boundary) | **5.89:1** | AA UI (3:1) |
| `--border-strong` on `--surface` (UI boundary) | **3.72:1** | AA UI (3:1) |
| `--border` on `--ground` (decorative hairline) | 1.34:1 | decorative only, non-text |

> Note on the base brand orange `--highlight` (#E8622C): as text on paper it is
> ~4.4:1 — **below** the 4.5 body floor. It is therefore approved for **fills,
> icons, and large text only**; for orange *body text* use `--highlight-ink`
> (#B5461A, 5.14:1).

### 2.2 Dark theme ("Blueprint")

| Role | Token | Hex | Notes |
|---|---|---|---|
| Ground (page) | `--ground` | `#0E1B2A` | deep navy |
| Surface (cards) | `--surface` | `#16273A` | raised navy |
| Surface sunken | `--surface-sunken` | `#101F30` | inset |
| Primary ink | `--ink` | `#E9E4D9` | warm off-white, not #FFF |
| Muted ink | `--ink-muted` | `#9DAAB8` | secondary text |
| Subtle ink (mono labels) | `--ink-subtle` | `#8A99A8` | annotations |
| Hairline border | `--border` | `#2C4056` | decorative dividers |
| Strong border (controls) | `--border-strong` | `#5A7089` | input outlines |
| Accent (blueprint blue) | `--accent` | `#7DB2DC` | interactive/primary |
| Accent hover | `--accent-hover` | `#94C2E6` | lighter press |
| On-accent | `--on-accent` | `#0E1B2A` | text/icon on accent fill |
| Highlight (safety orange) | `--highlight` | `#F0784A` | fills, icons, "act" |
| Highlight fill (button) | `--highlight-strong` | `#F0784A` | orange button bg |
| Highlight ink (orange text) | `--highlight-ink` | `#F2905F` | accessible orange text |
| On-highlight | `--on-highlight` | `#0E1B2A` | text on orange button |
| Success | `--success` | `#5FBE8A` | correct, complete |
| Danger | `--danger` | `#E97A6E` | error |
| XP / progress gold | `--xp` | `#E0B564` | XP counters, level marks |
| Focus ring | `--focus` | `#7DB2DC` | keyboard focus |

**Measured contrast — Dark**

| Pairing | Ratio | Passes |
|---|---|---|
| `--ink` on `--surface` | **11.96:1** | AA + AAA body |
| `--ink` on `--ground` | **13.70:1** | AA + AAA body |
| `--ink-muted` on `--surface` | **6.41:1** | AA body |
| `--ink-subtle` on `--surface` | **5.20:1** | AA body |
| `--accent` on `--surface` | **6.69:1** | AA body |
| `--on-accent` on `--accent` fill | **7.67:1** | AA body |
| `--highlight-ink` on `--surface` | **6.45:1** | AA body |
| `--highlight` on `--ground` (fill/large) | **6.20:1** | AA body |
| `--on-highlight` on `--highlight-strong` fill | **6.20:1** | AA body |
| `--success` on `--surface` | **6.65:1** | AA body |
| `--danger` on `--surface` | **5.39:1** | AA body |
| `--xp` on `--surface` | **7.91:1** | AA body |
| `--focus` on `--ground` (UI boundary) | **7.67:1** | AA UI (3:1) |
| `--border-strong` on `--ground` (UI boundary) | **3.40:1** | AA UI (3:1) |
| `--border` on `--ground` (decorative hairline) | 1.63:1 | decorative only, non-text |

**Disabled (both themes, exempt from AA by spec):** disabled ink sits ~2.8–3.3:1
against surface — deliberately recessive so "unavailable" reads instantly. Never
used for information the learner needs to read.

---

## 3. Typography

Two families. A humanist/geometric **sans** for everything readable, and a
**monospace** for technical-drawing annotation labels (section headers, token
counts, XP figures, rubric tags) — the mono is the single strongest carrier of
the "engineering drawing set" brand feel. Preferred webfonts degrade to robust
system stacks so nothing breaks before fonts load or on locked-down corp
machines.

```
--font-sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto,
             "Helvetica Neue", Arial, sans-serif;
--font-mono: "IBM Plex Mono", ui-monospace, "JetBrains Mono",
             "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;
```

**Type scale** (base 16px, ~1.25 major-third rhythm). Sizes in `rem`.

| Token | px | rem | Typical use | Line-height |
|---|---|---|---|---|
| `--text-2xs` | 11 | 0.6875 | mono micro-labels, cost readout | 1.3 |
| `--text-xs` | 12 | 0.75 | captions, chip text | 1.35 |
| `--text-sm` | 14 | 0.875 | secondary body, table cells | 1.5 |
| `--text-base` | 16 | 1.0 | body, lesson prose | 1.55 |
| `--text-md` | 18 | 1.125 | lead paragraph, card titles | 1.45 |
| `--text-lg` | 22 | 1.375 | section headings | 1.3 |
| `--text-xl` | 28 | 1.75 | screen titles | 1.2 |
| `--text-2xl` | 36 | 2.25 | score / XP hero numerals | 1.1 |
| `--text-3xl` | 44 | 2.75 | celebration moments (rare) | 1.05 |

**Weights:** 400 regular · 500 medium · 600 semibold · 700 bold. Mono uses 400/500
only. Body prose is 400; never set long-form body below `--text-sm`.

**Line-height tokens:** `--leading-tight: 1.1` · `--leading-snug: 1.3` ·
`--leading-normal: 1.55` · `--leading-relaxed: 1.7`.

**Measure:** lesson prose caps at ~68ch for readability (cognitive-load
management — one idea, comfortably scanned).

---

## 4. Spacing

4px base unit. Use tokens, not raw px.

| Token | px | | Token | px |
|---|---|---|---|---|
| `--space-0` | 0 | | `--space-5` | 20 |
| `--space-1` | 4 | | `--space-6` | 24 |
| `--space-2` | 8 | | `--space-8` | 32 |
| `--space-3` | 12 | | `--space-10` | 40 |
| `--space-4` | 16 | | `--space-12` | 48 |
| | | | `--space-16` | 64 |

Card interior padding: `--space-6` (24). Section rhythm: `--space-8`/`--space-10`.
Touch/click targets: minimum 44×44px.

---

## 5. Radii, borders, elevation

**Radii** — moderate, slightly squared to feel *engineered* rather than soft:
`--radius-sm: 4px` · `--radius-md: 8px` (default card/control) ·
`--radius-lg: 12px` · `--radius-xl: 16px` · `--radius-pill: 999px` (chips, XP bar).

**Borders:** hairline `1px solid var(--border)` for dividers; `1px solid
var(--border-strong)` for interactive control outlines (meets 3:1). Focus adds a
2px ring — see §7.

**Elevation** — soft, navy-tinted shadows in light; in dark we lean on borders +
a faint lift (shadows are near-invisible on dark grounds, so surface-step +
hairline does the work).

| Token | Light | Dark |
|---|---|---|
| `--elev-0` | none (flush) | none |
| `--elev-1` | `0 1px 2px rgba(22,40,60,.08), 0 1px 3px rgba(22,40,60,.06)` | `0 1px 2px rgba(0,0,0,.4)` + border |
| `--elev-2` | `0 2px 6px rgba(22,40,60,.10), 0 4px 12px rgba(22,40,60,.08)` | `0 2px 8px rgba(0,0,0,.5)` + border |
| `--elev-3` (modals/toasts) | `0 8px 24px rgba(22,40,60,.14)` | `0 10px 30px rgba(0,0,0,.6)` + border |

---

## 6. Motion

Motion communicates *state and progress*, never decoration for its own sake.
Construction metaphor: pieces **settle into place** (translate + ease-out), they
don't bounce like toys.

**Durations:** `--motion-fast: 120ms` (hover/press, toggles) ·
`--motion-base: 200ms` (enter/exit, expand) · `--motion-slow: 320ms`
(panel/route transitions) · `--motion-celebrate: 600ms` (XP gain, build-stage
advance, score reveal).

**Easings:** `--ease-standard: cubic-bezier(0.2, 0, 0, 1)` (default, decelerate
into place) · `--ease-emphasized: cubic-bezier(0.3, 0, 0, 1)` · `--ease-in:
cubic-bezier(0.4, 0, 1, 1)` (exits).

**Signature motions**
- *Beam settle* (team build gains a piece): new SVG element translates ~16px down
  + fades in over `--motion-celebrate`, `--ease-emphasized`. No bounce.
- *Score dial fill*: arc sweeps from 0 to value over 500ms once, on reveal.
- *XP tick*: numerals count up; progress bar fills left→right over `--motion-slow`.
- *Token pop*: tokens appear in sequence, 20ms stagger, fade+scale 0.96→1.

**Reduced motion — required fallbacks** (`@media (prefers-reduced-motion: reduce)`):
- Global: set all transition/animation durations to ~0.01ms; the token file ships
  a blanket rule.
- *Beam settle* → element simply appears at final position (opacity 0→1, ≤100ms,
  no translate).
- *Score dial* → arc renders at final value instantly; the numeral is the primary
  channel regardless.
- *XP tick / bar* → jump to final number and fill width instantly.
- *Token pop* → all tokens render at once, no stagger, no scale.
- No parallax, no looping/idle animation ever runs under reduced-motion.

The idle "quiet site" ambient sway on the build panel is **motion-optional** by
default and fully removed under reduced-motion (see learner-ui §build panel).

---

## 7. Accessibility standards

- **Contrast:** every text pairing meets AA (4.5 body / 3 large) — measured in §2.
  Meaningful UI boundaries (control outlines, focus) meet 3:1.
- **Focus visible:** all interactive elements show a 2px `--focus` ring at 2px
  offset (`box-shadow: 0 0 0 2px var(--ground), 0 0 0 4px var(--focus)` pattern so
  the ring reads on any surface). Never remove focus outlines.
- **Not color alone:** correct/incorrect, success/danger always pair color with an
  icon and/or text label. Score changes carry a numeral, not just a hue.
- **Targets:** ≥44×44px interactive area.
- **Motion:** every animation has a reduced-motion fallback (§6).
- **Semantics/ARIA:** score dials expose `role="meter"` with `aria-valuenow/min/max`
  and a text label; live regions (`aria-live="polite"`) announce XP gains, judge
  scores, and toast content. Token visualizer count is a labeled live region.
- **Keyboard:** full path through every MVP screen without a pointer; quiz options
  are radio/checkbox groups; drill submit is reachable and has a visible shortcut.
- **Text zoom / reflow:** layouts use rem + fluid max-widths; usable to 200% zoom
  and at 320px reflow width.

---

## 8. Theming & multi-tenant

Tokens are **semantic**, so a tenant brand kit maps onto them without touching
components:

- A tenant supplies primarily `--accent` (+ `--accent-hover`, `--on-accent`) and a
  logo. `--highlight` (safety orange) is a **product-owned** signal color and is
  discouraged from tenant override to protect the "act/next" affordance — but it
  *can* be themed if a client insists; the same `--on-highlight` contrast rule must
  be re-verified.
- Grounds/ink/surfaces stay product-owned to guarantee the AA contrast contract;
  tenant overrides that break measured ratios are rejected at config time.
- Implementation: a `[data-theme="light|dark"]` attribute on `:root` selects the
  base theme; a `[data-tenant="…"]` layer (or injected `<style>`) overrides only
  the whitelisted accent/logo tokens. Never hardcode a hex in a component.

See [`tokens.css`](./tokens.css) for the concrete variables.
