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
    // references/templates is the static HTML/JS prototype (plain global
    // scripts, no imports/build step) — it's a design reference, not app
    // code, so it isn't linted as part of this project.
    "references/**",
  ]),
]);

export default eslintConfig;
