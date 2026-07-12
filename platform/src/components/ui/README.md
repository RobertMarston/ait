# Scaffold UI kit

Token-backed, theme-aware, tenant-ready components implementing
`docs/design/components.md`. No hardcoded hex — every color comes from a semantic
token via Tailwind utilities (`bg-surface`, `text-ink`, `border-border-strong`,
`shadow-elev-1`, …) mapped in `src/app/globals.css`.

- **Theming:** `<html data-theme="light|dark">` selects the theme; with no
  attribute the CSS `prefers-color-scheme` fallback governs. `ThemeToggle`
  writes the attribute + `localStorage`; a pre-hydration inline script in
  `app/layout.tsx` applies the stored theme before first paint (no FOWT).
- **Motion:** durations/easings mirror the tokens (`./motion.ts`); every animated
  component uses framer-motion's `useReducedMotion()` for the spec's required
  opacity-only / snap-to-value fallback, on top of the global CSS kill-switch.
- **Focus:** the global `:focus-visible` double-ring utility (from `tokens.css`)
  covers all native controls; `Option`/`Card` re-expose it via `peer`/global rules.

## Deviations from the spec (and why)

1. **Button min-height = 44px.** The spec's padding (`--space-2`/`--space-4`)
   alone yields ~32px, but the universal rule mandates a 44×44 target. Padding is
   preserved for horizontal rhythm; a `min-h-11` enforces the target height.
2. **Danger button text uses `--on-highlight`.** There is no `--on-danger` token.
   `--on-highlight` flips exactly the right way (white text on the dark-red light
   fill; dark-navy text on the light-salmon dark fill), keeping contrast in both
   themes.
3. **"One highlight button per view" is not code-enforced.** It's a review-time
   rule; components can't know the view. Documented on `Button` and surfaced in the
   styleguide note instead.
4. **ScoreDial is a full 360° ring.** The spec says "radial 0–100 meter" without a
   gauge angle; a full ring reads cleanest. Band logic and `role="meter"` semantics
   are exactly per spec.
5. **Type scale mapped onto Tailwind `text-*`.** `text-lg/xl/2xl/3xl` (and the new
   `text-2xs`/`text-md`) are overridden to the design scale with paired
   line-heights, so utilities are the single source. Tailwind's default sizes for
   those names no longer apply — intentional, and only these components consume them.
6. **`cn.ts` is dependency-free.** Per the lane's allowance for a "tiny class-merge
   util"; no conflict-resolution merging is needed since components own their class
   composition.
7. **TeamBuildPanel stage-up toast is delegated via `onStageUp`.** Rather than
   coupling the panel to a `ToastProvider`, it reports stage increases to the
   parent, which raises the celebrate toast (see the styleguide). Keeps the
   composite decoupled while still demonstrating the composed reward.
