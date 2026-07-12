/**
 * Motion constants mirrored from design-system.md §6 / tokens.css, expressed as
 * framer-motion-friendly values (seconds + cubic-bezier arrays). CSS transitions
 * consume the --motion-* / --ease-* custom properties directly; framer-motion
 * needs JS numbers, so they live here in one place.
 *
 * Every animated component pairs these with `useReducedMotion()` and falls back
 * to an opacity-only / snap-to-value variant, per the spec's required fallbacks.
 */
export const DUR = {
  fast: 0.12,
  base: 0.2,
  slow: 0.32,
  celebrate: 0.6,
} as const;

export type Cubic = [number, number, number, number];

export const EASE = {
  standard: [0.2, 0, 0, 1] as Cubic,
  emphasized: [0.3, 0, 0, 1] as Cubic,
  in: [0.4, 0, 1, 1] as Cubic,
} as const;
