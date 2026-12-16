import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", ".next-preview/**", ".next-verify/**", ".next-envelope-check/**", "out/**", "build/**", "next-env.d.ts"]),
]);
