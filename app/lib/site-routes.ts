// Relative import on purpose: react-router.config.ts loads this file before
// Vite sets up the "~/" alias, so "~/" paths do not resolve here.
import { pillars } from "../content/services"

/** Pages that appear in the sitemap. */
export function sitemapPaths(): string[] {
  return [
    "/",
    "/about",
    "/services",
    ...pillars.map((p) => `/services/${p.slug}`),
    "/work",
    "/contact",
    "/privacy",
  ]
}

/**
 * Every path React Router renders to HTML at build time.
 * "/404" is prerendered so the host can serve it with a real 404 status.
 * Add new routes in sitemapPaths() so the sitemap and the build stay in step.
 */
export function prerenderPaths(): string[] {
  return [...sitemapPaths(), "/404"]
}
