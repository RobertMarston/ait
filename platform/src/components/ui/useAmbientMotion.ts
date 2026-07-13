"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const isTextTarget = (el: EventTarget | null): boolean => {
  const node = el as HTMLElement | null;
  if (!node) return false;
  const tag = node.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    node.isContentEditable === true
  );
};

/**
 * Gate for ambient looping motion (motion.md M4 doctrine, rules 3 & 5):
 *
 *  - **Never under reduced motion** — the loop is not mounted at all (a 0.01ms
 *    "loop" is still a running animation). The static gate `enabled && !reduce`
 *    is known at render, so callers never even attach the loop.
 *  - **Quiet during work** — pauses whenever a text input / textarea / select /
 *    contenteditable is focused anywhere in the document, and resumes ~3s after
 *    blur ("the site goes quiet when you pick up your tools").
 *  - **Idle CPU budget** — pauses when the tab is hidden (`document.hidden`).
 *
 * `enabled` lets a caller stop the loop for a domain reason (e.g. the build
 * panel at stage 6 "Opened" — the site is finished, lights stay on statically).
 *
 * Returns whether ambient loops should currently run.
 */
export function useAmbientMotion(enabled = true): boolean {
  const reduce = useReducedMotion();
  const gateOn = enabled && !reduce;
  const [paused, setPaused] = useState(false);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!gateOn) return;

    const onFocusIn = (e: FocusEvent) => {
      if (isTextTarget(e.target)) {
        if (blurTimer.current) clearTimeout(blurTimer.current);
        setPaused(true);
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      if (isTextTarget(e.target)) {
        if (blurTimer.current) clearTimeout(blurTimer.current);
        // Resume ~3s after the learner stops typing (motion.md rule 3).
        blurTimer.current = setTimeout(() => setPaused(document.hidden), 3000);
      }
    };
    const onVisibility = () =>
      setPaused(document.hidden || isTextTarget(document.activeElement));

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (blurTimer.current) clearTimeout(blurTimer.current);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [gateOn]);

  return gateOn && !paused;
}

export default useAmbientMotion;
