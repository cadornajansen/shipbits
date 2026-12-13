import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{jsx,tsx}"],
    ignores: ["components/ui/**"],
    rules: {
      // Keep dropdowns separate so legacy control counts can never permit one.
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.name=/^(select|option|optgroup|datalist)$/]",
          message: "Use the shadcn Select or Combobox from @/components/ui.",
        },
      ],
      "react/forbid-elements": [
        "error",
        {
          forbid: ["button", "input", "textarea", "dialog"].flatMap((tag) =>
            [tag, `motion.${tag}`, `m.${tag}`].map((element) => ({
              element,
              message: "use the matching shadcn component from @/components/ui.",
            })),
          ),
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "tools/analytics/.next/**",
    "tools/analytics/next-env.d.ts",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
