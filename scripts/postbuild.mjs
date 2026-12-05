// Runs after `react-router build`.
//   1. Writes sitemap.xml from every prerendered page. A page gets a lastmod
//      only when it has a real modified date (an article's dateModified in its
//      JSON-LD). Stamping every page with the build date would be untrue, and
//      search engines stop trusting a lastmod that changes without the page.
//   2. Writes the custom 404 document and removes the unused SPA fallback.
// Plain Node on purpose: no dependencies, no TypeScript.

import {
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
  copyFileSync,
  existsSync,
  rmSync,
} from "node:fs"
import { join, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../build/client", import.meta.url))

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) yield* walk(full)
    else yield full
  }
}

// "build/client/about/index.html" becomes "/about"; "index.html" becomes "/".
const pages = []
for (const file of walk(root)) {
  const rel = relative(root, file).split(sep).join("/")
  if (!rel.endsWith("index.html")) continue
  const path = "/" + rel.replace(/index\.html$/, "").replace(/\/$/, "")
  if (path === "/404") continue // the error page is not listed in the sitemap
  const html = readFileSync(file, "utf8")
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
  if (!canonical) throw new Error(`Missing canonical URL for ${path || "/"}`)
  const modified = html.match(/"dateModified":"(\d{4}-\d{2}-\d{2})"/)?.[1]
  pages.push({ path: path || "/", canonical, modified })
}
pages.sort((a, b) =>
  a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path)
)

const urls = pages
  .map((p) => {
    const loc = `    <loc>${p.canonical}</loc>`
    const lastmod = p.modified ? `\n    <lastmod>${p.modified}</lastmod>` : ""
    return `  <url>\n${loc}${lastmod}\n  </url>`
  })
  .join("\n")

writeFileSync(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
console.log(`sitemap.xml: ${pages.length} URLs`)

const notFound = join(root, "404", "index.html")
if (existsSync(notFound)) {
  copyFileSync(notFound, join(root, "404.html"))
  rmSync(join(root, "__spa-fallback.html"), { force: true })
  console.log("404.html written")
} else {
  console.error("404/index.html is missing: the 404 route did not prerender")
  process.exit(1)
}
