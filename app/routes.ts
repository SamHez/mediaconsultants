import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes"

// Relative import on purpose: this file is loaded before the "~/" alias exists.
import { caseStudies } from "./content/case-studies"
import { insightPages, postsByDate } from "./content/insights"
import { pillars } from "./content/services"

// The style guide exists only in `npm run dev`. Production builds leave the route
// out entirely, so it can't be reached through the SPA fallback either.
const devOnly =
  process.env.NODE_ENV === "production"
    ? []
    : [route("styleguide", "routes/styleguide.tsx")]

export default [
  ...devOnly,
  layout("routes/site-layout.tsx", [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    route("services", "routes/services._index.tsx"),
    // One exact route per practice area, not "services/:slug". Any other
    // /services/... address then falls to the catch-all 404 below, the route the
    // host's 404 page was prerendered from; a param route would hydrate that
    // HTML as a different page and render it twice.
    ...pillars.map((pillar) =>
      route(`services/${pillar.slug}`, "routes/services.$slug.tsx", {
        id: `service-${pillar.slug}`,
      })
    ),
    route("work", "routes/work.tsx"),
    // Case studies and Insights posts follow the same exact-route pattern.
    ...caseStudies.map((study) =>
      route(`work/${study.slug}`, "routes/work.$slug.tsx", {
        id: `case-study-${study.slug}`,
      })
    ),
    ...insightPages.map(({ path }, index) =>
      route(path.slice(1), "routes/insights._index.tsx", {
        id: `insights-page-${index + 1}`,
      })
    ),
    ...postsByDate.map((post) =>
      route(`insights/${post.slug}`, "routes/insights.$slug.tsx", {
        id: `insight-${post.slug}`,
      })
    ),
    route("contact", "routes/contact.tsx"),
    route("privacy", "routes/privacy.tsx"),
    // One catch-all route serves every missing URL. "/404" is prerendered
    // through it so the host can serve that HTML with a real 404 status. It
    // must be the same route id everywhere, or hydration at another URL
    // renders the page twice.
    route("*", "routes/not-found.tsx"),
  ]),
] satisfies RouteConfig
