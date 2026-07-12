"use client";

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";
import { DiamondIcon } from "./Icons";

const fieldBase =
  "w-full rounded-md bg-surface-sunken px-3 py-2 text-base text-ink " +
  "border border-border-strong placeholder:text-ink-subtle " +
  "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-standard)] " +
  "hover:border-accent focus:border-accent focus-visible:border-accent " +
  "disabled:cursor-not-allowed disabled:border-dashed disabled:border-border " +
  "disabled:bg-surface disabled:text-ink-disabled disabled:placeholder:text-ink-disabled";

const errorField = "border-danger hover:border-danger focus:border-danger";

function ErrorMessage({ id, children }: { id: string; children: ReactNode }) {
  return (
    <span
      id={id}
      className="flex items-center gap-1.5 text-sm text-danger"
      role="alert"
    >
      <DiamondIcon size={16} className="shrink-0" />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ input --- */

export interface TextInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** true → error border only; string → error border + message + icon. */
  error?: boolean | string;
  hint?: ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  function TextInput(
    { label, error, hint, className, id, disabled, ...props },
    ref,
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const msgId = `${inputId}-msg`;
    const hasErrText = typeof error === "string" && error.length > 0;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-ink">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasErrText ? msgId : undefined}
          className={cn(fieldBase, error && errorField, className)}
          {...props}
        />
        {hasErrText ? (
          <ErrorMessage id={msgId}>{error}</ErrorMessage>
        ) : (
          hint && <span className="text-sm text-ink-muted">{hint}</span>
        )}
      </div>
    );
  },
);

/* --------------------------------------------------------------- textarea --- */

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: boolean | string;
  hint?: ReactNode;
  /**
   * Drill-editor variant: an inline footer bar below the field. Use footerLeft
   * for the live token count (mono, --text-2xs) and footerRight for the run button.
   */
  footerLeft?: ReactNode;
  footerRight?: ReactNode;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      label,
      error,
      hint,
      footerLeft,
      footerRight,
      className,
      id,
      disabled,
      rows = 4,
      ...props
    },
    ref,
  ) {
    const autoId = useId();
    const inputId = id ?? autoId;
    const msgId = `${inputId}-msg`;
    const hasErrText = typeof error === "string" && error.length > 0;
    const hasFooter = footerLeft != null || footerRight != null;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-ink">
            {label}
          </label>
        )}
        {hasFooter ? (
          <div
            className={cn(
              "rounded-md border border-border-strong bg-surface-sunken",
              "transition-colors duration-[var(--motion-fast)] focus-within:border-accent hover:border-accent",
              error && "border-danger hover:border-danger focus-within:border-danger",
            )}
          >
            <textarea
              ref={ref}
              id={inputId}
              rows={rows}
              disabled={disabled}
              aria-invalid={error ? true : undefined}
              aria-describedby={hasErrText ? msgId : undefined}
              className={cn(
                "w-full resize-y rounded-t-md bg-transparent px-3 py-2 text-base text-ink",
                "border-0 outline-none placeholder:text-ink-subtle disabled:text-ink-disabled",
                className,
              )}
              {...props}
            />
            <div className="flex items-center justify-between gap-3 border-t border-border px-3 py-2">
              <span className="font-mono text-2xs text-ink-subtle tabular-nums">
                {footerLeft}
              </span>
              {footerRight}
            </div>
          </div>
        ) : (
          <textarea
            ref={ref}
            id={inputId}
            rows={rows}
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={hasErrText ? msgId : undefined}
            className={cn(fieldBase, "resize-y", error && errorField, className)}
            {...props}
          />
        )}
        {hasErrText ? (
          <ErrorMessage id={msgId}>{error}</ErrorMessage>
        ) : (
          hint && <span className="text-sm text-ink-muted">{hint}</span>
        )}
      </div>
    );
  },
);

export default TextInput;
