import { notFound } from "next/navigation";
import { getPack, packIds, type PackId } from "@/lib/content/registry";
import { PackOverview } from "@/components/learner/PackOverview";

export default async function PackPage({
  params,
  searchParams,
}: {
  params: Promise<{ packId: string }>;
  searchParams: Promise<{ done?: string }>;
}) {
  const { packId } = await params;
  const sp = await searchParams;
  if (!packIds.includes(packId as PackId)) notFound();
  const pack = getPack(packId as PackId);
  return <PackOverview pack={pack} done={sp.done === "1"} />;
}
