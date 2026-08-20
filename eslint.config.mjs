import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // This MVP fetches data with plain fetch() inside useEffect on client
      // dashboards instead of a data-fetching library (React Query/SWR) or
      // server components with revalidation. That's a deliberate scope call
      // for now, not an oversight, so this rule is disabled project-wide.
      "react-hooks/set-state-in-effect": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // mobile/ (Expo/React Native) and packages/* are separate workspaces
    // with their own tooling — eslint-config-next's rules (e.g. no
    // require() imports, which Metro configs need) don't apply to them.
    "mobile/**",
    "packages/**",
  ]),
]);

export default eslintConfig;
