// Runs after `react-router build`.
//   1. Writes sitemap.xml from every prerendered page.
//   2. Copies 404/index.html to 404.html so the host can serve it with a real
//      404 status (see ErrorDocument in public/.htaccess).
// Plain Node on purpose: no dependencies, no TypeScript.

import {
  readdirSync,
  statSync,
  writeFileSync,
  copyFileSync,
  existsSync,
} from "node:fs"
import { join, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../build/client", import.meta.url))
const siteUrl = (
  process.env.VITE_SITE_URL ?? "https://mediaconsultants.co.ug"
).replace(/\/$/, "")

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) yield* walk(full)
    else yield full
  }
}

// "build/client/about/index.html" becomes "/about"; "index.html" becomes "/".
const paths = []
for (const file of walk(root)) {
  const rel = relative(root, file).split(sep).join("/")
  if (!rel.endsWith("index.html")) continue
  const path = "/" + rel.replace(/index\.html$/, "").replace(/\/$/, "")
  if (path === "/404") continue // the error page is not listed in the sitemap
  paths.push(path === "/" ? "/" : path)
}
paths.sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)))

const lastmod = new Date().toISOString().slice(0, 10)
const urls = paths
  .map(
    (p) =>
      `  <url>\n    <loc>${siteUrl}${p === "/" ? "" : p}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
  )
  .join("\n")

writeFileSync(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
console.log(`sitemap.xml: ${paths.length} URLs`)

const notFound = join(root, "404", "index.html")
if (existsSync(notFound)) {
  copyFileSync(notFound, join(root, "404.html"))
  console.log("404.html written")
} else {
  console.error("404/index.html is missing: the 404 route did not prerender")
  process.exit(1)
}
