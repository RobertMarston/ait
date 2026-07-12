"use client";

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { CheckIcon, DiamondIcon } from "./Icons";

export type OptionFeedback = "correct" | "incorrect";

export interface OptionProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  type?: "radio" | "checkbox";
  label: ReactNode;
  description?: ReactNode;
  /**
   * Post-check result. `correct` → success ring + ✔; `incorrect` → NEUTRAL
   * ink-muted ring + ◈ (never a red X — non-punitive, per spec).
   */
  feedback?: OptionFeedback;
}

const focusRow =
  // Double focus ring on the whole row when the hidden input is focused.
  "peer-focus-visible:shadow-[0_0_0_2px_var(--ground),0_0_0_4px_var(--focus)]";

export const Option = forwardRef<HTMLInputElement, OptionProps>(function Option(
  {
    type = "radio",
    label,
    description,
    feedback,
    className,
    id,
    disabled,
    checked,
    ...props
  },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const shape = type === "radio" ? "rounded-full" : "rounded-sm";

  return (
    <label
      htmlFor={inputId}
      className={cn(
        "relative flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border bg-surface p-4",
        "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-standard)]",
        focusRow,
        // Default + selected tint (CSS, via peer). Feedback wins over these.
        !feedback && [
          "border-border hover:bg-surface-sunken",
          "peer-checked:border-accent peer-checked:bg-surface-sunken",
        ],
        feedback === "correct" && "border-success bg-surface-sunken",
        feedback === "incorrect" && "border-ink-muted bg-surface-sunken",
        disabled && "cursor-not-allowed opacity-70",
        className,
      )}
    >
      <input
        ref={ref}
        id={inputId}
        type={type}
        checked={checked}
        disabled={disabled}
        className="peer sr-only"
        {...props}
      />

      {/* Indicator. The input is a direct sibling, so peer-checked drives this
          span's text/bg color; children use currentColor so a single state
          selector lights up the dot / check. */}
      <span
        aria-hidden
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border",
          shape,
          !feedback && [
            "border-border-strong text-transparent",
            type === "radio"
              ? "peer-checked:border-accent peer-checked:text-accent"
              : "peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent",
          ],
          feedback === "correct" && "border-success text-success",
          feedback === "incorrect" && "border-ink-muted text-ink-muted",
        )}
      >
        {feedback === "correct" && <CheckIcon size={14} />}
        {feedback === "incorrect" && <DiamondIcon size={13} />}
        {!feedback && type === "radio" && (
          <span className="h-2.5 w-2.5 rounded-full bg-current" />
        )}
        {!feedback && type === "checkbox" && <CheckIcon size={14} />}
      </span>

      <span className="flex flex-col gap-0.5">
        <span className="text-base text-ink">{label}</span>
        {description && (
          <span className="text-sm text-ink-muted">{description}</span>
        )}
      </span>
    </label>
  );
});

export interface OptionGroupProps {
  legend: ReactNode;
  /** radiogroup semantics for single-select; checkbox group otherwise. */
  type?: "radio" | "checkbox";
  children: ReactNode;
  className?: string;
}

export function OptionGroup({
  legend,
  type = "radio",
  children,
  className,
}: OptionGroupProps) {
  return (
    <fieldset
      className={cn("flex flex-col gap-3", className)}
      role={type === "radio" ? "radiogroup" : "group"}
    >
      <legend className="mb-1 text-md font-semibold text-ink">{legend}</legend>
      {children}
    </fieldset>
  );
}

export default Option;
