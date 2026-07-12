"use client";

import { TeamBuildPanel, useToast } from "@/components/ui";
import { BUILD_STAGES } from "@/components/ui";
import { useProgress } from "@/lib/progress/ProgressProvider";
import { TEAM_TODAY_BASELINE } from "@/lib/progress";

/**
 * The docked team-build companion (learner-ui.md §7), wired to live progression.
 * Team XP = seeded baseline + every XP this learner earns, so the structure
 * builds as they learn. Stage-ups (crossing a collective threshold) raise a
 * celebrate toast via the panel's `onStageUp` callback.
 */
export function TeamPanel() {
  const { state, team } = useProgress();
  const { toast } = useToast();

  const personalToday = state.today.xp;
  const teamToday = TEAM_TODAY_BASELINE + personalToday;

  return (
    <TeamBuildPanel
      name="Kingsway Bridge"
      stage={team.stage}
      progressToNext={team.progressToNext}
      teamXp={{ value: team.value, max: team.max }}
      todayGain={teamToday.toLocaleString()}
      yourContribution={personalToday.toLocaleString()}
      onStageUp={(s) =>
        toast({
          tone: "celebrate",
          title: "Stage up!",
          description: `The team reached stage ${s} — ${BUILD_STAGES[s]}.`,
          duration: 6000,
        })
      }
    />
  );
}

export default TeamPanel;
