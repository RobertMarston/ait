"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "./motion";
import { CheckIcon, CloseIcon, InfoIcon, StarIcon } from "./Icons";

export type ToastTone = "success" | "info" | "celebrate";

export interface ToastOptions {
  tone?: ToastTone;
  title: ReactNode;
  description?: ReactNode;
  /** ms before auto-dismiss. Default ~4000. Pass 0 to disable. */
  duration?: number;
}

interface ToastRecord extends ToastOptions {
  id: string;
}

const MAX_STACK = 3;

function toneIcon(tone: ToastTone) {
  if (tone === "success") return <CheckIcon size={18} className="text-success" />;
  if (tone === "celebrate") return <StarIcon size={18} className="text-xp" />;
  return <InfoIcon size={18} className="text-accent" />;
}

/* --------------------------------------------------- presentational toast --- */

export interface ToastProps {
  tone?: ToastTone;
  title: ReactNode;
  description?: ReactNode;
  onClose?: () => void;
  className?: string;
}

/** Stateless toast card — used by the provider and directly in the styleguide. */
export function Toast({
  tone = "info",
  title,
  description,
  onClose,
  className,
}: ToastProps) {
  return (
    <div
      className={cn(
        "pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-start gap-3",
        "rounded-lg border border-border bg-surface p-4 shadow-elev-3",
        className,
      )}
    >
      <span className="mt-0.5 shrink-0">{toneIcon(tone)}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{title}</p>
        {description && (
          <p className="mt-0.5 text-sm text-ink-muted">{description}</p>
        )}
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="-m-1 shrink-0 rounded-sm p-1 text-ink-muted hover:text-ink"
        >
          <CloseIcon size={16} />
        </button>
      )}
    </div>
  );
}

/* ---------------------------------------------------------- context / hook --- */

interface ToastContextValue {
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

/* ------------------------------------------------------------------ item --- */

function ToastItem({
  record,
  onDismiss,
}: {
  record: ToastRecord;
  onDismiss: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const duration = record.duration ?? 4000;

  useEffect(() => {
    if (paused || duration <= 0) return;
    const t = window.setTimeout(() => onDismiss(record.id), duration);
    return () => window.clearTimeout(t);
  }, [paused, duration, record.id, onDismiss]);

  return (
    <motion.div
      layout={!reduce}
      initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24 }}
      transition={{ duration: reduce ? 0 : DUR.base, ease: EASE.standard }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Toast
        tone={record.tone}
        title={record.title}
        description={record.description}
        onClose={() => onDismiss(record.id)}
      />
    </motion.div>
  );
}

/* -------------------------------------------------------------- provider --- */

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const counter = useRef(0);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback((options: ToastOptions) => {
    const id = `toast-${counter.current++}`;
    setToasts((prev) => {
      const next = [...prev, { ...options, id }];
      // Collapse older ones beyond the max.
      return next.slice(-MAX_STACK);
    });
    return id;
  }, []);

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-relevant="additions"
        className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2"
      >
        <AnimatePresence initial={false}>
          {toasts.map((record) => (
            <ToastItem key={record.id} record={record} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export default Toast;
