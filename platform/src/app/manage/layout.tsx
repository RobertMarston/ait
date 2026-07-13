import { type ReactNode } from "react";
import { ManagerFrame } from "@/components/manager/ManagerFrame";

/**
 * Manager route layout. Sits OUTSIDE the (learner) route group, so it does not
 * inherit the learner header / team rail / footer — the manager gets its own
 * single-screen chrome via {@link ManagerFrame}.
 *
 * No auth gate for the demo (the stakeholder view is "dashboards are dashboards";
 * the manager surface is deliberately open here). In production this route would
 * be role-gated through the auth seam — read `getSession()`, check the user's
 * role/team, redirect learners — without touching the screen below.
 */
export default function ManageLayout({ children }: { children: ReactNode }) {
  return <ManagerFrame>{children}</ManagerFrame>;
}
