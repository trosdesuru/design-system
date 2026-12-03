import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.ts", "**/*.tsx"],
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-ignore": true,
          "ts-nocheck": true,
        },
      ],
    },
  },
  {
    files: ["src/registry/**/*.ts", "src/registry/**/*.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/docs/*",
                "@/app/*",
                "@/views/*",
                "@/widgets/*",
                "@/features/*",
                "@/entities/*",
                "@/shared/*",
                "next",
                "next/*",
              ],
              message:
                "Invariante de arquitectura: src/registry/ debe ser agnostico y no importar codigo de aplicacion ni de Next.js.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/shared/**/*.ts", "src/shared/**/*.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/entities/*",
                "@/features/*",
                "@/widgets/*",
                "@/views/*",
                "@/app/*",
                "@/docs/*",
              ],
              message:
                "Frontera FSD: src/shared/ no puede depender de capas superiores.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/entities/**/*.ts", "src/entities/**/*.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/features/*",
                "@/widgets/*",
                "@/views/*",
                "@/app/*",
                "@/docs/*",
              ],
              message:
                "Frontera FSD: src/entities/ no puede depender de features, widgets, views ni app.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/features/**/*.ts", "src/features/**/*.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/widgets/*", "@/views/*", "@/app/*"],
              message:
                "Frontera FSD: src/features/ no puede depender de widgets, views ni app.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/widgets/**/*.ts", "src/widgets/**/*.tsx"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/views/*", "@/app/*"],
              message:
                "Frontera FSD: src/widgets/ no puede depender de views ni app.",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
