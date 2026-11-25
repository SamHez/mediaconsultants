import type { Config } from "@react-router/dev/config"

import { prerenderPaths } from "./app/lib/site-routes"

export default {
  // No server at runtime: every route below is rendered to HTML at build time.
  ssr: false,
  prerender: prerenderPaths(),
} satisfies Config
