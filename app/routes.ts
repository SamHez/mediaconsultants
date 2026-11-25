import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes"

export default [
  layout("routes/site-layout.tsx", [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    route("services", "routes/services._index.tsx"),
    route("services/:slug", "routes/services.$slug.tsx"),
    route("work", "routes/work.tsx"),
    route("contact", "routes/contact.tsx"),
    route("privacy", "routes/privacy.tsx"),
    // "/404" is prerendered so the host can serve it with a real 404 status.
    route("404", "routes/not-found.tsx", { id: "not-found-page" }),
    route("*", "routes/not-found.tsx", { id: "not-found-catch-all" }),
  ]),
] satisfies RouteConfig
