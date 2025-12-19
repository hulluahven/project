import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import eslintReact from "eslint-plugin-react";
import prettierPlugin from "eslint-plugin-prettier";
import jsxA11yPlugin from "eslint-plugin-jsx-a11y";
import eslintConfigPrettier from "eslint-config-prettier";
import { defineConfig, globalIgnores } from "eslint/config";

globalIgnores(["dist", "node_modules"]);
export default defineConfig({
  files: ["**/*.{ts,tsx}"],
  rules: {
    ...tseslint.rules,
    "no-console": "warn",
    "no-unused-vars": "error",
    "no-shadow": "error",
    "no-restricted-syntax": ["error", "WithStatement"],
    "no-underscore-dangle": "error",
    "no-cond-assign": ["error", "except-parens"],
    "jsx-a11y/alt-text": "error",
  },
  extends: [
    js.configs.recommended,
    tseslint.configs.recommended,
    reactHooks.configs.flat.recommended,
    reactRefresh.configs.vite,
  ],
  languageOptions: {
    ecmaVersion: 2020,
    globals: globals.browser,
    parserOptions: eslintReact.configs.recommended,
  },
  plugins: {
    "react-hooks": reactHooks,
    "typescript-eslint": tseslint,
    prettier: prettierPlugin,
    react: eslintReact,
    "jsx-a11y": jsxA11yPlugin,
    },
});
