import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { getPack, type PackId } from "@/lib/content/registry";
import { packScreenIds } from "@/lib/learn/pack-utils";
import { LEARNING_PATH, trackName } from "@/lib/learn/tracks";
import { TeamProgress } from "@/components/manager/TeamProgress";
import type { PathPackInfo } from "@/lib/progress";

export const metadata: Metadata = {
  title: "Team progress — Scaffold Manager",
  description: "Confirm the cohort is engaged and spot anyone quietly stuck.",
};

/**
 * Manager view — the single team-progress screen. Loads the path packs from the
 * registry (validated at import) and hands the client a serializable summary per
 * pack; the live "You" row and every aggregate are computed client-side from live
 * progression + the seeded cohort roster.
 */
export default async function ManagePage() {
  const session = await getSession();
  // The roster tags this row with a "You" pill, so the name stays plain.
  const youName = session?.user.name ?? "You";

  const packs: PathPackInfo[] = LEARNING_PATH.map((id: PackId) => {
    const pack = getPack(id);
    return {
      id: pack.manifest.id,
      title: pack.manifest.title,
      track: trackName(pack.manifest.id),
      // Stringified so role resolution (e.g. governance = level 301) survives
      // the manifest's mixed number/string level values.
      level: String(pack.manifest.level),
      xpTotal: pack.manifest.xpTotal,
      screenIds: packScreenIds(pack),
      quizIds: pack.lessons.flatMap((l) =>
        l.screens.filter((s) => s.kind === "quiz").map((s) => s.id),
      ),
    } satisfies PathPackInfo;
  });

  return <TeamProgress packs={packs} youName={youName} />;
}
