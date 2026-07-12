"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "highlight"
  | "secondary"
  | "ghost"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Leading icon (before label). */
  leftIcon?: ReactNode;
  /** Trailing icon (after label) — e.g. a ChevronRight for "next action". */
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

// Base: min 44px target (universal rule) even though padding is per-spec.
const base =
  "inline-flex min-h-11 select-none items-center justify-center gap-2 rounded-md " +
  "font-semibold whitespace-nowrap transition-[background-color,box-shadow,transform,filter] " +
  "duration-[var(--motion-fast)] ease-[var(--ease-standard)] cursor-pointer " +
  "active:translate-y-px disabled:cursor-not-allowed disabled:active:translate-y-0";

const sizes: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-2.5 text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-on-accent shadow-elev-1 hover:bg-accent-hover active:shadow-none " +
    "disabled:bg-surface-sunken disabled:text-ink-disabled disabled:shadow-none",
  // The single "act" button — orange. Use at most once per view.
  highlight:
    "bg-highlight-strong text-on-highlight shadow-elev-1 hover:brightness-[0.94] active:shadow-none " +
    "disabled:bg-surface-sunken disabled:text-ink-disabled disabled:shadow-none disabled:brightness-100",
  secondary:
    "bg-transparent text-accent border border-border-strong hover:bg-surface-sunken active:bg-surface-sunken " +
    "disabled:border-border disabled:text-ink-disabled disabled:bg-transparent",
  ghost:
    "bg-transparent text-accent hover:bg-surface-sunken active:bg-surface-sunken " +
    "disabled:text-ink-disabled disabled:bg-transparent",
  // No dedicated on-danger token: --on-highlight flips exactly right (white in
  // light on the dark-red fill, dark navy in dark on the light-salmon fill).
  danger:
    "bg-danger text-on-highlight shadow-elev-1 hover:brightness-[0.94] active:shadow-none " +
    "disabled:bg-surface-sunken disabled:text-ink-disabled disabled:shadow-none disabled:brightness-100",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    fullWidth,
    className,
    type = "button",
    disabled,
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      className={cn(
        base,
        sizes[size],
        variants[variant],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </button>
  );
});

export default Button;
