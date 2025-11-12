import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";
import boundaries from "eslint-plugin-boundaries";
import next from "eslint-config-next";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
    ...nextVitals,
  ...nextTs,
  ...next,
    ...tseslint.configs.strictTypeChecked,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    "node_modules/**",
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "src/components/ui/**/*",
    "prisma/generated/**",
    "prisma/generated"
  ]),
  {
    languageOptions: {
      parserOptions: {
        projectService: true, // Auto-detects tsconfig
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      boundaries,
    },
    settings: {
      "boundaries/include": ["src/**/*"],
      "boundaries/elements": [
        {
          mode: "full",
          type: "shared",
          pattern: [
            "src/components/**/*",
            "src/hooks/**/*",
            "src/lib/**/*",
            "src/types/**/*",
            "src/env.ts",
            "src/prisma.gen/**/*",
            "src/services/**/*",
            "src/shared/**/*",
          ],
        },
        {
          mode: "full",
          type: "feature",
          capture: ["featureName"],
          pattern: ["src/features/*/**/*"],
        },
        {
          mode: "full",
          type: "app",
          capture: ["_", "fileName"],
          pattern: ["src/app/**/*"],
        },
        {
          mode: "full",
          type: "neverImport",
          pattern: ["src/**/*"],
        },
      ],
    },
    rules: {
      // TypeScript rules - disallow any, as, and !
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/consistent-type-assertions": [
        "error",
        {
          assertionStyle: "never",
        },
      ],
      // Disable next/image rule to allow using img
      "@next/next/no-img-element": "off",
      // Async/Promise rules
      "no-async-promise-executor": "error",
      "no-await-in-loop": "warn",
      "no-promise-executor-return": "error",
      "require-atomic-updates": "error",
      "max-nested-callbacks": ["warn", 3],
      "no-return-await": "warn",
      "prefer-promise-reject-errors": "error",
      // Boundaries rules
      "boundaries/no-unknown": ["error"],
      "boundaries/no-unknown-files": ["error"],
      "boundaries/element-types": [
        "error",
        {
          default: "disallow",
          rules: [
            {
              from: ["shared"],
              allow: ["shared", "feature"],
            },
            {
              from: ["feature"],
              allow: [
                "shared",
                ["feature", { featureName: "${from.featureName}" }],
              ],
            },
            {
              from: ["app", "neverImport"],
              allow: ["shared", "feature"],
            },
            {
              from: ["app"],
              allow: [["app", { fileName: "*.css" }]],
            },
          ],
        },
      ],
      '@typescript-eslint/no-deprecated': 'warn',
    },
  },
]);

export default eslintConfig;
