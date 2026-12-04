// Checks the built site (build/client) for the SEO basics, page by page.
// Run: npm run seo (after npm run build). It also runs as the last step of npm run check.
//
// Errors fail the run. Warnings are worth a look but do not fail it.
// Plain Node, no dependencies, so it works anywhere the build does.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative, sep } from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("../build/client", import.meta.url))
const siteUrl = "https://mediaconsultants.co.ug"

const TITLE_MAX = 65
const DESC_MIN = 120
const DESC_IDEAL_MIN = 140
const DESC_MAX = 160

const errors = []
const warnings = []
const fail = (page, message) => errors.push(`${page}  ${message}`)
const warn = (page, message) => warnings.push(`${page}  ${message}`)

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) yield* walk(full)
    else yield full
  }
}

const decode = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")

// ---- Collect the built pages ----
const pages = []
for (const file of walk(root)) {
  const rel = relative(root, file).split(sep).join("/")
  if (!rel.endsWith("index.html")) continue
  const path = "/" + rel.replace(/index\.html$/, "").replace(/\/$/, "")
  pages.push({
    path: path === "/" ? "/" : path,
    html: readFileSync(file, "utf8"),
  })
}

const known = new Set(pages.map((p) => p.path))
const titles = new Map()
const descriptions = new Map()

for (const { path, html } of pages) {
  const is404 = path === "/404"
  const meta = (attr, value) =>
    decode(
      html.match(
        new RegExp(`<meta ${attr}="${value}" content="([^"]*)"`)
      )?.[1] ?? ""
    )

  // ---- Title and description ----
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "")
  const description = meta("name", "description")
  if (!title) fail(path, "no <title>")
  else if (title.length > TITLE_MAX)
    fail(
      path,
      `title is ${title.length} characters (max ${TITLE_MAX}): ${title}`
    )
  if (!description) fail(path, "no meta description")
  else if (description.length > DESC_MAX)
    fail(
      path,
      `description is ${description.length} characters (max ${DESC_MAX})`
    )
  else if (description.length < DESC_MIN && !is404)
    fail(
      path,
      `description is ${description.length} characters (min ${DESC_MIN})`
    )
  else if (description.length < DESC_IDEAL_MIN && !is404)
    warn(
      path,
      `description is ${description.length} characters (aim for ${DESC_IDEAL_MIN} to ${DESC_MAX})`
    )
  if (title) titles.set(title, [...(titles.get(title) ?? []), path])
  if (description)
    descriptions.set(description, [
      ...(descriptions.get(description) ?? []),
      path,
    ])

  // ---- Canonical, robots, social tags ----
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  const expected = path === "/" ? siteUrl : `${siteUrl}${path}`
  if (!canonical) fail(path, "no canonical link")
  else if (canonical !== expected)
    fail(path, `canonical is ${canonical}, expected ${expected}`)

  const robots = meta("name", "robots")
  if (is404 && !robots.includes("noindex"))
    fail(path, "404 page must be noindex")
  if (!is404 && robots.includes("noindex")) fail(path, "page is set to noindex")
  if (!is404 && !robots.includes("max-image-preview:large"))
    warn(path, "robots meta lacks max-image-preview:large")

  for (const property of [
    "og:title",
    "og:description",
    "og:url",
    "og:image",
    "og:image:alt",
  ]) {
    if (!meta("property", property)) fail(path, `missing ${property}`)
  }
  if (!meta("name", "twitter:card")) fail(path, "missing twitter:card")
  if (meta("property", "og:url") && meta("property", "og:url") !== expected)
    fail(path, "og:url does not match the canonical")
  if (!/<html lang="en"/.test(html)) fail(path, 'html lang is not "en"')
  if (!/<meta name="viewport"/.test(html)) fail(path, "no viewport meta")

  // ---- Headings: one h1, no skipped levels ----
  const headings = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) =>
    Number(m[1])
  )
  const h1s = headings.filter((level) => level === 1).length
  if (h1s !== 1) fail(path, `${h1s} h1 elements (needs exactly one)`)
  for (let i = 1; i < headings.length; i++) {
    if (headings[i] - headings[i - 1] > 1) {
      fail(path, `heading jumps from h${headings[i - 1]} to h${headings[i]}`)
      break
    }
  }

  // ---- Images: alt, dimensions ----
  for (const tag of html.match(/<img\b[^>]*>/g) ?? []) {
    const src = tag.match(/\bsrc="([^"]*)"/)?.[1] ?? "(no src)"
    if (!/\balt=/.test(tag)) fail(path, `image without alt: ${src}`)
    if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag))
      fail(path, `image without width and height (layout shift): ${src}`)
  }

  // ---- Structured data: valid JSON with a type ----
  const blocks = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
    ),
  ]
  if (blocks.length === 0) fail(path, "no JSON-LD")
  const types = []
  for (const [, body] of blocks) {
    try {
      const data = JSON.parse(body)
      if (!data["@type"]) fail(path, "a JSON-LD block has no @type")
      else types.push(data["@type"])
    } catch {
      fail(path, "a JSON-LD block is not valid JSON")
    }
  }
  if (!is404 && !types.includes("Organization"))
    fail(path, "no Organization JSON-LD")
  if (path.startsWith("/insights/") && !types.includes("Article"))
    fail(path, "an insight post needs Article JSON-LD")
  if (path.startsWith("/services/") && !types.includes("Service"))
    fail(path, "a service page needs Service JSON-LD")
  if (
    path !== "/" &&
    !is404 &&
    !types.includes("BreadcrumbList") &&
    path !== "/privacy"
  )
    warn(path, "no BreadcrumbList JSON-LD")

  // ---- Internal links point at pages that exist ----
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
    const target = href.split("#")[0].split("?")[0].replace(/\/$/, "") || "/"
    if (known.has(target)) continue
    if (existsSync(join(root, target))) continue // a file such as the PDF
    fail(path, `link to ${href} has no page or file behind it`)
  }
}

// ---- Duplicates across pages ----
for (const [title, where] of titles)
  if (where.length > 1) fail(where.join(", "), `share the title "${title}"`)
for (const [text, where] of descriptions)
  if (where.length > 1)
    fail(where.join(", "), `share a description: ${text.slice(0, 60)}...`)

// ---- Site files ----
const sitemap = existsSync(join(root, "sitemap.xml"))
  ? readFileSync(join(root, "sitemap.xml"), "utf8")
  : ""
if (!sitemap) fail("sitemap.xml", "missing")
for (const { path } of pages) {
  if (path === "/404") continue
  const loc = path === "/" ? siteUrl : `${siteUrl}${path}`
  if (!sitemap.includes(`<loc>${loc}</loc>`))
    fail("sitemap.xml", `does not list ${loc}`)
}
if (sitemap.includes("/404<")) fail("sitemap.xml", "lists the 404 page")

const robotsTxt = existsSync(join(root, "robots.txt"))
  ? readFileSync(join(root, "robots.txt"), "utf8")
  : ""
if (!robotsTxt.includes(`Sitemap: ${siteUrl}/sitemap.xml`))
  fail("robots.txt", "does not point to the sitemap")
if (!existsSync(join(root, "404.html"))) fail("404.html", "missing")
if (!existsSync(join(root, "llms.txt"))) warn("llms.txt", "missing")

// ---- Report ----
const counted = pages.filter((p) => p.path !== "/404").length
console.log(`SEO audit: ${pages.length} pages (${counted} indexable)`)
for (const line of warnings) console.log(`  warn   ${line}`)
for (const line of errors) console.log(`  ERROR  ${line}`)
if (errors.length > 0) {
  console.log(`\n${errors.length} error(s), ${warnings.length} warning(s)`)
  process.exit(1)
}
console.log(`OK, ${warnings.length} warning(s)`)
