import nextConfigVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextConfigVitals,
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "node_modules/**"
    ]
  }
];

export default eslintConfig;
