// Content-pack validator.
//
// Loads every JSON pack in src/content through the real loadPack() choke point
// (the same schema the app uses) and prints a per-pack lessons/screens/XP
// summary. Exits non-zero on any validation failure, so it can gate CI.
//
// Run: `npm run validate:content`
// Node (>=22.18 / 24) strips the types from the imported .ts schema at runtime,
// so no build step or extra dependency is needed.

import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { loadPack } from "../src/lib/content/schema.ts";

const here = dirname(fileURLToPath(import.meta.url));
const contentDir = join(here, "..", "src", "content");

// Non-pack config files that live in src/content but are NOT content packs, so
// they must not be run through loadPack(). Each has its own schema + reader
// (e.g. pricing-config.json → src/lib/content/pricing.ts).
const NON_PACK_FILES = new Set(["pricing-config.json"]);

const files = readdirSync(contentDir)
  .filter((f) => f.endsWith(".json") && !NON_PACK_FILES.has(f))
  .sort();

let failures = 0;
let totalScreens = 0;

console.log(`\nValidating ${files.length} content pack(s) in src/content\n`);

for (const file of files) {
  const path = join(contentDir, file);
  let raw;
  try {
    raw = JSON.parse(readFileSync(path, "utf8"));
  } catch (err) {
    failures++;
    console.error(`FAIL  ${file}  — invalid JSON: ${err.message}`);
    continue;
  }

  let pack;
  try {
    pack = loadPack(raw);
  } catch (err) {
    failures++;
    console.error(`FAIL  ${file}\n${err.message}\n`);
    continue;
  }

  // Recompute the XP total from the screens and check it against the manifest.
  const kinds = {};
  let xpSum = 0;
  let screenCount = 0;
  for (const lesson of pack.lessons) {
    for (const screen of lesson.screens) {
      xpSum += screen.xp;
      screenCount++;
      kinds[screen.kind] = (kinds[screen.kind] ?? 0) + 1;
    }
  }
  totalScreens += screenCount;

  const declared = pack.manifest.xpTotal;
  const xpOk = declared === xpSum;
  if (!xpOk) failures++;

  const kindSummary = Object.entries(kinds)
    .map(([k, n]) => `${n} ${k}`)
    .join(", ");

  const status = xpOk ? "OK  " : "FAIL";
  console.log(
    `${status}  ${pack.manifest.id.padEnd(18)} ` +
      `level ${String(pack.manifest.level).padEnd(6)} ` +
      `${pack.lessons.length} lessons  ${screenCount} screens  ` +
      `XP ${xpSum}` +
      (xpOk ? "" : ` (manifest.xpTotal=${declared} MISMATCH)`),
  );
  console.log(`        screens: ${kindSummary}`);
  if (!xpOk) {
    console.error(
      `        XP MISMATCH: screens sum to ${xpSum} but manifest.xpTotal is ${declared}`,
    );
  }
}

console.log(
  `\n${files.length - failures}/${files.length} pack(s) valid — ${totalScreens} screens total\n`,
);

if (failures > 0) {
  console.error(`Content validation FAILED with ${failures} problem(s).`);
  process.exit(1);
}
console.log("Content validation passed.");
