"use client";

import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Interactive cards (path nodes, track cards) lift on hover and take a focus
   * ring. Provide an onClick/href-like behavior yourself; this only styles.
   */
  interactive?: boolean;
  /** Renders no shadow/hairline emphasis — for nested/flush containers. */
  flush?: boolean;
  as?: "div" | "article" | "section" | "li";
}

/**
 * Surface container. Light leans on shadow; dark leans on the hairline border
 * (shadows nearly vanish on --ground) — so we ship BOTH the border and the
 * shadow in every theme, which reads crisp in light and provides the edge in dark.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { interactive, flush, as = "div", className, children, ...props },
  ref,
) {
  const Comp = as as "div";
  return (
    <Comp
      ref={ref}
      className={cn(
        "rounded-lg border border-border bg-surface p-6 text-ink",
        !flush && "shadow-elev-1",
        interactive && [
          "cursor-pointer transition-[box-shadow,transform] duration-[var(--motion-base)] ease-[var(--ease-standard)]",
          "hover:-translate-y-px hover:shadow-elev-2 active:translate-y-0 active:shadow-elev-1",
          // Cards aren't natively focusable; consumers add tabIndex/role. Focus
          // ring still applies via the global :focus-visible utility.
          "focus-visible:outline-none",
        ],
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
});

export interface CardLabelProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

/** Mono ALL-CAPS annotation label — the technical-drawing "section header" voice. */
export function CardLabel({ className, children, ...props }: CardLabelProps) {
  return (
    <span
      className={cn(
        "font-mono text-2xs uppercase tracking-[0.08em] text-ink-subtle",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export default Card;
