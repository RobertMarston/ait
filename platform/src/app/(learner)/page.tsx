import { getPack, type PackId } from "@/lib/content/registry";
import { packScreenIds } from "@/lib/learn/pack-utils";
import { LEARNING_PATH, trackName } from "@/lib/learn/tracks";
import { PathHome, type PackSummary } from "@/components/learner/PathHome";

/**
 * Home — the learning path. Loads the path packs from the registry (validated at
 * import) and hands the client a serializable summary per pack; live progress,
 * locking and the "you are here" node are computed client-side from progression.
 */
export default function Home() {
  const packs: PackSummary[] = LEARNING_PATH.map((id: PackId) => {
    const pack = getPack(id);
    return {
      id: pack.manifest.id,
      title: pack.manifest.title,
      level: String(pack.manifest.level),
      description: pack.manifest.description,
      prerequisites: pack.manifest.prerequisites,
      xpTotal: pack.manifest.xpTotal,
      note: pack.manifest.note,
      track: trackName(pack.manifest.id),
      lessonCount: pack.lessons.length,
      screenIds: packScreenIds(pack),
    } satisfies PackSummary;
  });

  return <PathHome packs={packs} />;
}
