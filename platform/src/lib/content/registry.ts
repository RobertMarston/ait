import { loadPack, type ContentPack } from "@/lib/content/schema";

import sample101Json from "@/content/sample-101.json";
import core101Json from "@/content/core-101.json";
import core201Json from "@/content/core-201.json";
import core301Json from "@/content/core-301.json";
import core401Json from "@/content/core-401.json";
import electiveAecJson from "@/content/elective-aec.json";
import addonCopilotJson from "@/content/addon-copilot.json";

/**
 * Content-pack registry.
 *
 * The single import point for the engines wave: instead of each caller reaching
 * for a raw JSON file, it asks the registry for a pack by id and receives a
 * value already validated through `loadPack`. Validation runs eagerly at module
 * load, so a malformed pack fails loudly here (at import) rather than surfacing
 * as a broken screen mid-lesson.
 *
 * `sample-101` stays registered because the placeholder home page still imports
 * it directly; keeping it here means every shipped pack validates through one
 * code path.
 */

/** Raw (unvalidated) pack JSON keyed by pack id. */
const rawPacks = {
  "sample-101": sample101Json,
  "core-101": core101Json,
  "core-201": core201Json,
  "core-301": core301Json,
  "core-401": core401Json,
  "elec-aec": electiveAecJson,
  "addon-copilot": addonCopilotJson,
} as const;

/** Stable pack id union for callers that want type-safe lookups. */
export type PackId = keyof typeof rawPacks;

/** All registered pack ids, in registration order. */
export const packIds = Object.keys(rawPacks) as PackId[];

/**
 * Every registered pack, validated. Built eagerly so any schema violation
 * throws at import time.
 */
export const packs: Record<PackId, ContentPack> = Object.fromEntries(
  (Object.entries(rawPacks) as [PackId, unknown][]).map(([id, json]) => [
    id,
    loadPack(json),
  ]),
) as Record<PackId, ContentPack>;

/** Look up a validated pack by id, throwing if it is not registered. */
export function getPack(id: PackId): ContentPack {
  const pack = packs[id];
  if (!pack) {
    throw new Error(
      `Unknown content pack: ${id}. Registered packs: ${packIds.join(", ")}`,
    );
  }
  return pack;
}
