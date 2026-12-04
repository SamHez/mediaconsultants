# Media Consultants Limited website

The website for [Media Consultants Limited](https://mediaconsultants.co.ug), a media, public relations and digital communications agency in Kampala, Uganda.

**Status:** launch pages built and passing `npm run check`. Photography, final logo and deployment are outstanding. See [docs/CHECKLIST.md](docs/CHECKLIST.md).

## Stack

React Router v8 (static prerendering), React 19, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, Remix Icon, DM Sans and General Sans. Details are in [docs/02_tech-stack/01_stack.md](docs/02_tech-stack/01_stack.md).

## Docs

All planning lives in [docs/](docs/README.md): the brief, decisions, design system, page specs and the build checklist.

## Getting started

Needs Node 22.22 or later (24 recommended) and npm.

```bash
npm install
npm run dev          # local dev server
npm run check        # typecheck, lint, format check and a full build (run before every push)
npm run build        # static site in build/client, plus sitemap.xml and 404.html
npm run og           # regenerate public/og/default.png (needs Chrome or Edge)
```

Upload the contents of `build/client/` to the host's document root. See [docs/02_tech-stack/06_deployment.md](docs/02_tech-stack/06_deployment.md).
