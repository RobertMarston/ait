"use client";

import { useCallback, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { DUR, EASE } from "./motion";
import { MoonIcon, SunIcon } from "./Icons";

export const THEME_STORAGE_KEY = "scaffold-theme";
const THEME_EVENT = "scaffold-theme-change";

type Theme = "light" | "dark";

function osPrefersDark(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

/** Effective theme = explicit data-theme on <html>, else OS preference. */
function resolveTheme(): Theme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "light" || attr === "dark") return attr;
  }
  return osPrefersDark() ? "dark" : "light";
}

// External store: re-read the resolved theme whenever the OS preference changes
// or we dispatch a change after toggling. Using useSyncExternalStore keeps this
// SSR-safe and free of setState-in-effect cascades.
function subscribe(onChange: () => void): () => void {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", onChange);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    mq.removeEventListener("change", onChange);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

export interface ThemeToggleProps {
  className?: string;
}

/**
 * Sets `data-theme` on <html>, persists to localStorage, and — while the user
 * has never chosen — tracks the OS preference live. Pairs with the pre-hydration
 * inline script in layout.tsx that applies the stored theme before first paint,
 * so there is no flash-of-wrong-theme. Server snapshot is `null` (theme unknown
 * without the DOM/matchMedia), settling on the client with no hydration mismatch.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const reduce = useReducedMotion();
  const theme = useSyncExternalStore<Theme | null>(
    subscribe,
    resolveTheme,
    () => null,
  );

  const toggle = useCallback(() => {
    const next: Theme = resolveTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable — attribute still applies for the session */
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const known = theme !== null;
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={known ? `Switch to ${next} theme` : "Toggle color theme"}
      title={known ? `Switch to ${next} theme` : "Toggle color theme"}
      suppressHydrationWarning
      className={cn(
        "relative inline-flex h-11 w-11 items-center justify-center rounded-md",
        "border border-border-strong bg-surface text-ink cursor-pointer",
        "transition-colors duration-[var(--motion-fast)] ease-[var(--ease-standard)]",
        "hover:bg-surface-sunken active:translate-y-px",
        className,
      )}
    >
      <span className="relative block h-5 w-5">
        <AnimatePresence initial={false} mode="popLayout">
          {known && (
            <motion.span
              key={theme}
              className="absolute inset-0 flex items-center justify-center"
              initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.6 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.6 }}
              transition={{ duration: reduce ? 0 : DUR.base, ease: EASE.standard }}
            >
              {theme === "dark" ? <MoonIcon /> : <SunIcon />}
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}

export default ThemeToggle;
