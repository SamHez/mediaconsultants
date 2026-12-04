# Architecture

## Folder structure

```
mediaconsultants/
├── app/
│   ├── root.tsx                 # <html> shell, favicon links, error boundary
│   ├── routes.ts                # explicit route config
│   ├── app.css                  # Tailwind import, tokens, base layer (the file shadcn edits)
│   ├── routes/                  # one module per route: meta and the page composition
│   │   ├── site-layout.tsx      # skip link, header, <main>, footer
│   │   ├── home.tsx  about.tsx  services._index.tsx  services.$slug.tsx
│   │   └── work.tsx  contact.tsx  privacy.tsx  not-found.tsx
│   ├── components/
│   │   ├── ui/                  # shadcn primitives on Base UI. Owned code.
│   │   ├── layout/              # Container, Section, SkipLink, Breadcrumbs, SiteHeader, MobileNav, SiteFooter
│   │   ├── shared/              # Logo, Eyebrow, SectionHeading, PageHeader, ArrowLink, ButtonLink, CheckList, ResponsiveImage, Prose, ContactMethod
│   │   └── blocks/              # page sections: HomeHero, ServiceDirectory, ProcessSteps, CtaBand, ContactForm...
│   ├── content/                 # typed site data, the only place copy lives
│   │   ├── site.ts              # name, contacts, hours, registration, socials, navigation
│   │   ├── services.ts          # 4 pillars, their services and FAQs
│   │   └── company.ts           # process, advantages, purpose, values, team, clients, media houses
│   └── lib/
│       ├── utils.ts             # cn()
│       ├── url.ts               # absoluteUrl()
│       ├── seo.ts               # buildMeta(): title, description, canonical, OG, Twitter, JSON-LD
│       ├── schema.ts            # Organization, ProfessionalService, Service, FAQPage, BreadcrumbList
│       ├── site-routes.ts       # sitemapPaths() and prerenderPaths(), shared by the build
│       └── contact-schema.ts    # zod rules and service options, mirrored in contact.php
├── public/                      # copied as-is into the build
│   ├── .htaccess  robots.txt  favicon.svg  logo.svg
│   ├── og/default.png
│   └── api/contact.php  config.example.php
├── scripts/
│   ├── postbuild.mjs            # sitemap.xml and 404.html
│   └── make-og.mjs  og/default.html   # renders the Open Graph image (npm run og)
├── components.json              # shadcn config
├── react-router.config.ts  vite.config.ts  eslint.config.js  prettier.config.js
├── .github/workflows/           # ci.yml, deploy.yml
└── docs/
```

## Dependency direction

Imports only flow downward. A lower layer never imports from a higher one.

```
routes/  →  blocks/  →  shared/ + layout/  →  ui/  →  lib/
   └──────────────→  content/  (routes and blocks read content; ui never does)
```

- **`ui/`** knows nothing about MCL. It holds generic primitives only.
- **`shared/` and `layout/`** are MCL-aware building blocks, without page-specific copy.
- **`blocks/`** are full-width page sections. They take data through props, so the same block can serve several pages.
- **`routes/`** compose blocks, pass content in, and export `meta`.

## Routing

`app/routes.ts` lists every route explicitly:

```ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("services", "routes/services._index.tsx"),
  route("services/:slug", "routes/services.$slug.tsx"),
  route("work", "routes/work._index.tsx"),
  route("contact", "routes/contact.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
```

The full URL list is in [../04_pages/00_sitemap.md](../04_pages/00_sitemap.md).

## Content model

Content is typed TypeScript, so a missing field is a build error rather than a blank space on the page.

```ts
// app/content/services.ts (shape)
export type ServicePillar = {
  slug: "media-relations" | "research-reputation" | "digital-branding" | "production-events";
  title: string;
  summary: string;          // one line, used on cards
  intro: string;            // pillar page lead
  icon: RemixIconName;
  services: { name: string; description: string }[];
  seo: { title: string; description: string };
};
```

Insights posts (Phase 2) are MDX files with frontmatter: title, description, date, author and cover. They're read at build time by the route loader through `import.meta.glob`.

## Images

- Originals (about 1600 px JPEGs) live in `assets-src/photos/`, with their sources and licences in `CREDITS.md`.
- `npm run images` (`scripts/make-images.mjs`, using `sharp`) writes each photo to `public/images/` as WebP at 480, 768, 1080 and 1440 px (plus 2400 px for the press photo, used as a full-bleed background) (D37). The output is committed, so builds and CI never run `sharp`.
- `app/content/images.ts` maps each photo to its `src` (the 1440 px file) and a `srcSet` of all its widths. Pages spread one into `ResponsiveImage` and add their own `alt`.
- `ResponsiveImage` sets `sizes`, lazy loading and `fetchpriority`. Portrait (4:5) crops request larger files, because they use only part of a landscape photo.
- The hero image is the page's LCP element: `priority` gives it `fetchpriority="high"` and no lazy loading, and React emits a matching preload link.
