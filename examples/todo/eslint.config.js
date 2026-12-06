import js from "@eslint/js";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";
import scopedOwnership from "../../index.js";

export default defineConfig([
  globalIgnores(["dist", "coverage"]),
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    plugins: {
      "scoped-ownership": scopedOwnership,
    },
    rules: {
      "scoped-ownership/scoped-ownership": [
        "error",
        {
          sourceRoot: "src",
          aliases: { "@": "." },
          boundaries: ["app", "compositions", "components", "entities"],
          supportBoundaries: ["assets", "lib", "shared"],
          globalComponentsBoundary: "@components",
          globalComponentsLayer: "components",
        },
      ],
    },
  },
]);
