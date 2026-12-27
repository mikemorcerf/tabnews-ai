import { defineConfig, globalIgnores } from "eslint/config";
import js from "@eslint/js";
import vitest from "@vitest/eslint-plugin";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";

const noMocks = "Tests must use the real server and database, no mocks.";

const forbiddenMocks = Object.fromEntries(
  [
    "mock",
    "doMock",
    "mockObject",
    "importMock",
    "fn",
    "spyOn",
    "stubGlobal",
    "stubEnv",
    "useFakeTimers",
    "setSystemTime",
  ].map((method) => [method, noMocks]),
);

const eslintConfig = defineConfig([
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
  },
  ...nextVitals,
  {
    files: ["tests/**"],
    plugins: { vitest },
    extends: ["vitest/recommended"],
    rules: {
      "vitest/no-restricted-vi-methods": ["error", forbiddenMocks],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
