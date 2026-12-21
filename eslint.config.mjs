import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

// ESLint flat config.
//
// The rule sets from eslint-config-next (core-web-vitals and TypeScript
// recommended) are used as shipped. Do not switch a rule off here without an
// inline comment that explains why (docs/upgrade/03-master-upgrade-plan.md,
// task WS0-05).
const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // The site is a static export (`output: "export"`), where next/image
      // cannot optimise images at request time. The upgrade plan (03 §2.3)
      // uses plain <img> with explicit width and height, or inline SVG, instead.
      "@next/next/no-img-element": "off",
    },
  },
  {
    ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
