# Tech stack

Versions were checked on npm on 2026-11-25. Pin exact versions in `package.json` when scaffolding. Upgrade deliberately, not as a side effect of other work.

## Core

| Layer | Choice | Version | Notes |
|---|---|---|---|
| Runtime | Node.js | 24.x (local: 24.22.1) | React Router v8 needs 22.22 or later. |
| Package manager | npm | ships with Node | One lockfile (`package-lock.json`). Don't mix in pnpm or yarn. |
| Framework | React Router (framework mode) | 8.5.3 | `react-router` and `@react-router/dev`. |
| UI library | React | 19.3.x | React Router v8 needs 19.2.7 or later. |
| Build tool | Vite | 8.x | Comes with the React Router template. |
| Language | TypeScript, strict mode | Whatever the template pins | TypeScript 7.0 (the native compiler) is now the latest. Keep the template's version unless lint tooling supports 7. |
| Styling | Tailwind CSS | 4.3.x | Tokens live in CSS (`@theme`), not in a JS config file. |
| UI primitives | shadcn/ui on **Base UI** (`@base-ui/react`) | CLI 4.23.x, Base UI 1.9.x | The component source is copied into `app/components/ui/` and owned by us. Triggers use the `render` prop, not `asChild`. |
| Icons | Remix Icon | `@remixicon/react` 4.9.x | See [../03_design-system/04_imagery-and-icons.md](../03_design-system/04_imagery-and-icons.md). |
| Fonts | DM Sans (body, variable) and General Sans (headings, variable) | `@fontsource-variable/dm-sans` 5.x; General Sans woff2 from Fontshare in `app/assets/fonts/general-sans/` (D29) | Self-hosted, so there are no requests to Google Fonts or Fontshare. |
| Forms | react-hook-form and zod | 7.92.x and 4.x | Used with the shadcn `Field` components. |
| Class helpers | `clsx`, `tailwind-merge`, `class-variance-authority` | Installed by shadcn | Used through `cn()` and `cva()` only. |

## Rendering: static prerendering

Every public URL is rendered to HTML **at build time**. Browsers and crawlers get complete HTML. React then hydrates the page for interactive parts such as the menu and the form.

```ts
// react-router.config.ts (shape, confirm against the docs when scaffolding)
import type { Config } from "@react-router/dev/config";
import { getStaticPaths } from "./app/lib/site-routes";

export default {
  ssr: false,                  // no server at runtime
  prerender: () => getStaticPaths(), // every route, including /services/:slug
} satisfies Config;
```

Consequences:

- **No route `action`s.** With `ssr: false`, route actions aren't allowed. The contact form submits from the client to a PHP script on the same host (see [06_deployment.md](06_deployment.md)).
- **Loaders run at build time** for prerendered paths. Use them to read content modules and Markdown/MDX.
- **Dynamic segments must be listed.** `getStaticPaths()` returns every slug from `app/content/`. The same list feeds the sitemap, so the two can't drift apart.
- **Known build issues in v8.** Two open GitHub issues report occasional `ECONNREFUSED` errors and a fixed 10-second timeout during the prerender step ([#15255](https://github.com/remix-run/react-router/issues/15255), [#15745](https://github.com/remix-run/react-router/issues/15745)). With about 15 pages this is unlikely to bite. If it does, rerun the build. CI retries the build step once.

## Why React Router v8 over TanStack Start

| | React Router v8 | TanStack Start 1.x |
|---|---|---|
| Static output | `ssr: false` and `prerender`, documented for static hosting | `prerender` with link crawling, auto sitemap |
| Fit | Close to a normal React app. Small API surface. | Strong, but server-function oriented. More than a marketing site needs. |
| Maturity | v8 has been out for months (8.5.x) | 1.0 stable since 13 October 2026 |

React Router v8 is the more direct path to plain HTML pages with React, and it fits the deadline. This is recorded as D10 in the [decision log](../01_project/02_decisions.md).

## Tooling

| Tool | Purpose |
|---|---|
| ESLint (flat config) with `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y` | Code quality and accessibility lint |
| Prettier with `prettier-plugin-tailwindcss` | Formatting and consistent class order |
| `react-router typegen` | Typed route params, loaders and meta |
| Vitest | Unit tests for `app/lib/` helpers (SEO builders, route list) |
| Playwright with `@axe-core/playwright` (Phase 2) | Smoke tests and accessibility checks against the built site |
| Lighthouse CI (Phase 2) | Performance, SEO and accessibility budgets on every PR |

## Not used, on purpose

- **No CSS-in-JS** and no second styling system.
- **No animation library at launch.** CSS transitions and one small reveal helper cover what we need. Add `motion` only if a real need appears.
- **No carousel for testimonials.** Static cards keep all content visible and accessible.
- **No embedded Google Map.** It's heavy and hurts load time. Link to Maps and show the address instead.
- **No lucide-react.** shadcn defaults to it, so swap its icons for Remix Icon. See the components doc.
