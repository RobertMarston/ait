import { type ReactNode } from "react";
import { getSession } from "@/lib/auth";
import { LearnerFrame } from "@/components/learner/LearnerFrame";

/**
 * Learner route-group layout. Establishes the demo session (mock auth) on the
 * server and renders the persistent frame (header + team-build companion +
 * footer) around every learner screen. The styleguide route lives outside this
 * group, so it keeps its own chrome.
 */
export default async function LearnerLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getSession();
  const userName = session?.user.name ?? "Learner";

  return <LearnerFrame userName={userName}>{children}</LearnerFrame>;
}
