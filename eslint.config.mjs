import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Ported Copycat / video-library studio sources.
    "app/components/CopycatPanel.tsx",
    "app/components/*Preview.tsx",
    "app/lib/copycat/**",
    "app/lib/image-template-*.ts",
    "app/lib/constants.ts",
    "app/lib/apps.ts",
    "app/lib/highlight-word.ts",
    "app/lib/pinterest.ts",
    "app/lib/app-auth.ts",
    "app/lib/media-proxy.ts",
    "app/lib/nighty-video-templates/**",
    "app/lib/spill-quiz/**",
    "app/lib/video-library/**",
    "app/lib/video-template-fresh-baked-donut/**",
    "app/studio/library/video-library-client.tsx",
    "app/api/auth/**",
    "app/api/video-library/**",
    "lib/mongodb.ts",
  ]),
]);

export default eslintConfig;
