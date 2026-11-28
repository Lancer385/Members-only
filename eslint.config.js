import js from "@eslint/js";
import globals from "globals";
import ejsTemplates from "eslint-plugin-ejs-templates";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ejs}"],
    plugins: { js, "ejs-templates": ejsTemplates },
    processor: "ejs-templates/ejs",
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
  },
]);
