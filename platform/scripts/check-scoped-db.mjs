#!/usr/bin/env node
// Tenant-scope security lint (backstop for the ESLint rule "scaffold/no-unscoped-db").
//
// D1 has no row-level security — src/lib/db IS the RLS layer (see its doctrine).
// Every tenant-scoped query MUST derive identity from the verified session via
// forUser() / forTenant(). The raw getDb() handle and the underlying
// getCloudflareContext() binding are AUTH/SYSTEM USE ONLY. This script fails CI
// if any file OUTSIDE the allowlisted system layer references either symbol, so
// a future feature query can't be built unscoped (cross-tenant) with no session
// filter. It is dependency-free so it runs even if ESLint is unavailable.
//
// Run via: npm run lint:security

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");

// System layer allowed to touch raw D1 (must mirror eslint.config.mjs ignores).
const ALLOW = [
  join("src", "lib", "db"),
  join("src", "lib", "auth"),
  join("src", "lib", "ai", "budget.ts"),
];

const FORBIDDEN = ["getDb", "getCloudflareContext"];

function isAllowlisted(absPath) {
  const rel = relative(ROOT, absPath);
  return ALLOW.some((a) => rel === a || rel.startsWith(a + sep));
}

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(ts|tsx)$/.test(entry)) out.push(full);
  }
  return out;
}

// Strip /* ... */ block comments but keep newlines so line numbers are preserved,
// so doc references like `{@link getDb}` in JSDoc aren't flagged.
function stripBlockComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
}

const violations = [];
for (const file of walk(SRC)) {
  if (isAllowlisted(file)) continue;
  const raw = readFileSync(file, "utf8");
  const lines = stripBlockComments(raw).split(/\r?\n/);
  const original = raw.split(/\r?\n/);
  lines.forEach((line, i) => {
    // Also drop // line comments before matching.
    const code = line.replace(/\/\/.*$/, "");
    for (const sym of FORBIDDEN) {
      if (new RegExp(`\\b${sym}\\b`).test(code)) {
        violations.push({
          file: relative(ROOT, file),
          line: i + 1,
          sym,
          text: (original[i] ?? line).trim(),
        });
      }
    }
  });
}

if (violations.length > 0) {
  console.error("Tenant-scope security lint FAILED: raw D1 access outside the system layer.\n");
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line}  uses '${v.sym}'`);
    console.error(`      ${v.text}`);
  }
  console.error(
    "\nFeature code must use forUser(session) / forTenant(session) so every " +
      "tenant-scoped query is filtered on the session-derived id. If this file is " +
      "legitimately part of the auth/system layer, add it to the allowlist in " +
      "scripts/check-scoped-db.mjs AND eslint.config.mjs.",
  );
  process.exit(1);
}

console.log("Tenant-scope security lint passed: no raw D1 access outside the system layer.");
