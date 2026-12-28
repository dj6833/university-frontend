import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  { ignores: ["dist", "playwright-report", "test-results"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    },
  },
  {
    // Why this rule is turned off here:
    // These UI library files come from shadcn/ui and Refine, and they naturally
    // export helper functions/styles alongside components. Turning off this
    // refresh warning stops ESLint from telling us to rewrite those library files.
    //
    // Why other rules are NOT turned off here:
    // We have customized some of these files (like sign-in-form and data-table),
    // so we keep all other lint rules active to catch real bugs in our changes.
    files: [
      "src/components/ui/**/*.{ts,tsx}",
      "src/components/refine-ui/**/*.{ts,tsx}",
    ],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  }
);
