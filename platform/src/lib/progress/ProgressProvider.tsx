"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProgressStore } from "./index";
import { levelInfo, teamStageInfo } from "./economy";
import type { ProgressState, ProgressStore } from "./types";

interface ProgressContextValue {
  store: ProgressStore;
  state: ProgressState;
  level: ReturnType<typeof levelInfo>;
  team: ReturnType<typeof teamStageInfo>;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

/**
 * Binds the progression store to React via `useSyncExternalStore` and records
 * today's presence once on mount. The server/first-hydration snapshot is the
 * seeded state, so there is no hydration mismatch; the real (localStorage)
 * snapshot swaps in immediately after.
 */
export function ProgressProvider({ children }: { children: ReactNode }) {
  const store = getProgressStore();

  const state = useSyncExternalStore(
    store.subscribe.bind(store),
    store.getState.bind(store),
    store.getServerState.bind(store),
  );

  useEffect(() => {
    store.markActiveToday();
  }, [store]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      store,
      state,
      level: levelInfo(state.earnedXp),
      team: teamStageInfo(state.teamXp),
    }),
    [store, state],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within <ProgressProvider>");
  return ctx;
}
