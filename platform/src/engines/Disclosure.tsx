"use client";

import { useId, useState, type ReactNode } from "react";
import { CardLabel } from "@/components/ui";
import { ChevronRightIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

export interface DisclosureProps {
  /** The always-visible clickable title (the summary line). */
  title: ReactNode;
  /** Optional mono eyebrow label above/beside the title (CardLabel voice). */
  label?: ReactNode;
  /** Revealed content. */
  children: ReactNode;
  /** Uncontrolled initial state. */
  defaultOpen?: boolean;
  /** Controlled open state (pair with `onOpenChange`). */
  open?: boolean;
  /** Fires with the next open state on toggle. */
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * A collapsed-by-default disclosure panel — a local engines-lane component
 * because the ui kit has no Disclosure yet. Accessible (`<button
 * aria-expanded>` controlling a region), works controlled or uncontrolled.
 *
 * NOTE FOR LATER PROMOTION: if a second consumer outside `src/engines` needs
 * this, lift it into `src/components/ui` as a shared `Disclosure`.
 */
export function Disclosure({
  title,
  label,
  children,
  defaultOpen = false,
  open: openProp,
  onOpenChange,
  className,
}: DisclosureProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internal;
  const contentId = useId();

  const toggle = () => {
    const next = !open;
    if (!isControlled) setInternal(next);
    onOpenChange?.(next);
  };

  return (
    <div
      className={cn(
        "rounded-md border border-border bg-surface-sunken",
        className,
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={toggle}
        className="flex w-full items-center gap-2 rounded-md px-4 py-3 text-left"
      >
        <ChevronRightIcon
          size={16}
          className={cn(
            "shrink-0 text-accent transition-transform duration-[var(--motion-fast)]",
            open && "rotate-90",
          )}
        />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          {label && <CardLabel>{label}</CardLabel>}
          <span className="text-sm font-medium text-accent">{title}</span>
        </span>
      </button>
      {open && (
        <div id={contentId} className="px-4 pb-4 pt-1">
          {children}
        </div>
      )}
    </div>
  );
}

export default Disclosure;
