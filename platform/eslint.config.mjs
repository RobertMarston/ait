import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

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
]);

export default eslintConfig;
