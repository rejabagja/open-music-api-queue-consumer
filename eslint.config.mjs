import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import DicodingSharedConfig from 'eslint-config-dicodingacademy';

export default defineConfig([
  DicodingSharedConfig,
  { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.node } },
  { files: ["**/*.js"], languageOptions: { sourceType: "commonjs" } },
]);
