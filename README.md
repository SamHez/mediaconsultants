# Media Consultants Limited website

The website for [Media Consultants Limited](https://mediaconsultants.co.ug), a media, public relations and digital communications agency in Kampala, Uganda.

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

## Deploy to cPanel

Run `npm run publish:site` from the source checkout. It builds the static pages, runs the SEO audit and pushes the deployable files to `origin/deploy`. In cPanel, use **Git Version Control → Manage → Pull or Deploy → Update from Remote** on the checkout tracking that branch.

The domain must serve the built files from its document root. If the Git checkout is elsewhere, copy the build output into the document root or upload a ZIP of the contents of `build/client/` through File Manager. Include `.htaccess`. See the [deployment guide](docs/02_tech-stack/06_deployment.md) for the host and post-deploy checks.
