import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    // New in eslint-config-next 16 (React Compiler rules). Existing effects in the
    // settings menu, home page and resume timeline trip them; kept as warnings until
    // those components are reworked, so the upgrade itself changes no behavior.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/preserve-manual-memoization": "warn",
    },
  },
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts", "nextscaffoldtmp/**"],
  },
];

export default eslintConfig;
