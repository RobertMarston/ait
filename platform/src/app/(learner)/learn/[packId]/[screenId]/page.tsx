import { notFound } from "next/navigation";
import { getPack, packIds, type PackId } from "@/lib/content/registry";
import { packScreenIds } from "@/lib/learn/pack-utils";
import { Player } from "@/components/learner/Player";

export default async function ScreenPage({
  params,
}: {
  params: Promise<{ packId: string; screenId: string }>;
}) {
  const { packId, screenId } = await params;
  if (!packIds.includes(packId as PackId)) notFound();
  const pack = getPack(packId as PackId);
  if (!packScreenIds(pack).includes(screenId)) notFound();
  return <Player pack={pack} screenId={screenId} />;
}
