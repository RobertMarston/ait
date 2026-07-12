"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { EASE } from "./motion";

// Alternating tints — boundary conveyed by gap + tint (not hue alone) so it's
// colorblind-safe. Both tints keep AA with --ink.
const EVEN_TINT = "bg-surface-sunken";
const ODD_TINT = "bg-[color-mix(in_srgb,var(--accent)_14%,var(--surface))]";

export interface TokenChipProps {
  index: number;
  children: React.ReactNode;
  className?: string;
}

/** A single token chip. Usually rendered via <TokenChips />. */
export function TokenChip({ index, children, className }: TokenChipProps) {
  return (
    <span
      className={cn(
        "inline-block whitespace-pre rounded-sm px-1.5 py-0.5 font-mono text-sm text-ink",
        index % 2 === 0 ? EVEN_TINT : ODD_TINT,
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface TokenChipsProps {
  /** Ordered token strings (whitespace preserved). */
  tokens: string[];
  /** Accessible live label for the running count. */
  countLabel?: boolean;
  className?: string;
}

/**
 * Token visualizer strip. Chips pop in with a 20ms stagger + 0.96→1 scale;
 * under reduced motion they all appear at once. The count is an aria-live region.
 */
export function TokenChips({
  tokens,
  countLabel = true,
  className,
}: TokenChipsProps) {
  const reduce = useReducedMotion();

  return (
    <div>
      <div className={cn("flex flex-wrap gap-1", className)}>
        {tokens.map((tok, i) => (
          <motion.span
            key={`${i}-${tok}`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: reduce ? 0 : 0.15,
              delay: reduce ? 0 : i * 0.02,
              ease: EASE.standard,
            }}
          >
            <TokenChip index={i}>{tok}</TokenChip>
          </motion.span>
        ))}
      </div>
      {countLabel && (
        <span aria-live="polite" className="sr-only">
          {tokens.length} tokens
        </span>
      )}
    </div>
  );
}

export default TokenChip;
