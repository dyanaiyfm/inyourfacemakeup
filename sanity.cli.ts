import { defineCliConfig } from "sanity/cli";

/**
 * Config for the `sanity` CLI only — the Studio itself is embedded in Next.js
 * at /studio and reads sanity.config.ts, not this file. This exists so CLI
 * commands (dataset export/import, document delete, schema deploy) know which
 * project to talk to. Values are the same public identifiers used everywhere
 * else; the CLI authenticates with your own `sanity login` session, so no token
 * belongs here.
 */
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "l79tv7dv",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  },
});
