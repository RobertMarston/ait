"use client";

import { type ReactNode } from "react";
import { ToastProvider } from "@/components/ui";
import { ProgressProvider } from "@/lib/progress/ProgressProvider";
import { AppHeader } from "./AppHeader";
import { TeamPanel } from "./TeamPanel";
import { DemoFooter } from "./DemoFooter";
import { XpGainFx } from "./XpGainFx";

/**
 * The persistent learner frame (learner-ui.md §0): a fixed XP/progress header
 * and a docked team-build companion around the active-task center column. The
 * team panel is a right rail on desktop and reflows above the task on smaller
 * screens (a single instance, so stage-up fires exactly once). Wraps everything
 * in the Toast + Progress providers the header, team panel and engines share.
 */
export function LearnerFrame({
  userName,
  children,
}: {
  userName: string;
  children: ReactNode;
}) {
  return (
    <ProgressProvider>
      <ToastProvider>
        <div className="flex min-h-full flex-col">
          <AppHeader userName={userName} />

          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 xl:flex-row">
            <main className="order-2 min-w-0 flex-1 xl:order-1">{children}</main>
            <aside className="order-1 w-full xl:order-2 xl:w-[340px]">
              <div className="xl:sticky xl:top-20">
                <TeamPanel />
              </div>
            </aside>
          </div>

          <DemoFooter />
          <XpGainFx />
        </div>
      </ToastProvider>
    </ProgressProvider>
  );
}

export default LearnerFrame;
