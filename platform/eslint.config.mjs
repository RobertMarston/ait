import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * Tenant-scope guard (security gate).
 *
 * D1 has no row-level security — src/lib/db IS the RLS layer: every tenant-scoped
 * query MUST derive identity from the verified session via forUser() / forTenant()
 * (see src/lib/db/index.ts doctrine). The raw `getDb()` handle and the underlying
 * `getCloudflareContext()` binding are AUTH/SYSTEM USE ONLY: feature code that
 * grabs either can build an unscoped, cross-tenant query with no session filter.
 *
 * This rule fails the build if any file OUTSIDE the allowlisted system layer
 * imports or calls `getDb` or `getCloudflareContext`. That forces feature code to
 * obtain its DB handle through the scoped accessors (which inject user_id /
 * tenant_id), so a tenant-scoped query cannot be constructed without a session.
 *
 * Allowlist (the system layer, applied via `ignores` on the rule block below):
 *   - src/lib/db/**        the RLS layer itself
 *   - src/lib/auth/**      auth queries run before a session exists (cross-tenant)
 *   - src/lib/ai/budget.ts system cost-control counters keyed by session user id
 */
const RESTRICTED = new Set(["getDb", "getCloudflareContext"]);

const scaffoldPlugin = {
  rules: {
    "no-unscoped-db": {
      meta: {
        type: "problem",
        docs: {
          description:
            "Disallow raw D1 access (getDb / getCloudflareContext) outside the " +
            "system layer; feature code must use forUser()/forTenant().",
        },
        schema: [],
        messages: {
          forbidden:
            "'{{name}}' is AUTH/SYSTEM USE ONLY. Feature code must access D1 " +
            "through forUser(session) / forTenant(session) so every query is " +
            "filtered on the session-derived id (D1 has no row-level security).",
        },
      },
      create(context) {
        return {
          ImportSpecifier(node) {
            const name = node.imported?.name;
            if (name && RESTRICTED.has(name)) {
              context.report({ node, messageId: "forbidden", data: { name } });
            }
          },
          CallExpression(node) {
            const callee = node.callee;
            if (callee?.type === "Identifier" && RESTRICTED.has(callee.name)) {
              context.report({
                node: callee,
                messageId: "forbidden",
                data: { name: callee.name },
              });
            }
          },
        };
      },
    },
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // OpenNext / Cloudflare generated artifacts (not source).
    ".open-next/**",
    ".wrangler/**",
    "cloudflare-env.d.ts",
    // Deploy-time Worker entrypoint: imports the generated .open-next/worker.js
    // and targets the Workers runtime. Compiled/validated by wrangler at deploy,
    // not by the Next app's tsc/eslint.
    "cloudflare-worker.ts",
  ]),
  // Tenant-scope guard: forbid raw D1 access outside the allowlisted system layer.
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/lib/db/**", "src/lib/auth/**", "src/lib/ai/budget.ts"],
    plugins: { scaffold: scaffoldPlugin },
    rules: { "scaffold/no-unscoped-db": "error" },
  },
]);

export default eslintConfig;
