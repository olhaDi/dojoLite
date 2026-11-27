import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";
import prettier from "eslint-config-prettier";

const playwrightRecommended = playwright.configs["flat/recommended"];

export default defineConfig(
  {
    ignores: [
      "node_modules/",
      "dojo.lms.lite/",
      "playwright-report/",
      "test-results/",
      ".playwright/",
      ".playwright-cli/",
    ],
  },

  eslint.configs.recommended,

  // Type-aware TypeScript rules (catch e.g. a forgotten `await`)
  tseslint.configs.recommendedTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/await-thenable": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },

  // Playwright best practices for test files
  {
    ...playwrightRecommended,
    files: ["e2e-tests/**/*.ts"],
    rules: {
      ...playwrightRecommended.rules,
      "playwright/no-focused-test": "error",
      "playwright/no-skipped-test": "warn",
      "playwright/no-wait-for-timeout": "error",
      "playwright/no-page-pause": "error",
      "playwright/prefer-web-first-assertions": "error",
      // Page-object methods named expect* contain the assertions.
      "playwright/expect-expect": ["warn", { assertFunctionPatterns: ["^expect"] }],
    },
  },

  // Must be last: turns off rules that conflict with Prettier
  prettier,
);
