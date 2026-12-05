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

const internalLinks = new Map()

function sameSiteUrl(href, page) {
  const url = URL.parse(decode(href), siteUrl + page)
  return url?.origin === siteUrl ? url : null
}

function checkAsset(page, href) {
  const url = sameSiteUrl(href, page)
  if (!url) return
  const file = join(root, url.pathname)
  if (!existsSync(file) || !statSync(file).isFile())
    fail(page, "missing asset " + url.pathname)
}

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
  if (!is404 && /\b(noindex|nofollow|none)\b/i.test(robots))
    fail(path, "robots meta prevents indexing or following links")
  for (const [, directives] of html.matchAll(
    /<meta name="googlebot" content="([^"]*)"/gi
  ))
    if (!is404 && /\b(noindex|nofollow|none)\b/i.test(directives))
      fail(path, "Googlebot-specific meta prevents indexing or following links")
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
  checkAsset(path, meta("property", "og:image"))
  if (
    !/<main\b[^>]*>[\s\S]*?<h1\b[^>]*>[\s\S]*?<\/h1>[\s\S]*?<\/main>/.test(html)
  )
    fail(path, "the initial HTML has no main content with a page heading")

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
    if (src === "(no src)") fail(path, "image has no source")
    else checkAsset(path, src)
    const srcSet = tag.match(/\bsrcset="([^"]*)"/i)?.[1]
    if (srcSet)
      for (const candidate of srcSet.split(","))
        checkAsset(path, candidate.trim().split(/\s+/)[0])
  }
  for (const tag of html.match(/<link\b[^>]*>/g) ?? []) {
    if (
      !/\brel="(?:stylesheet|modulepreload|preload|icon|apple-touch-icon)"/.test(
        tag
      )
    )
      continue
    const href = tag.match(/\bhref="([^"]+)"/)?.[1]
    if (href) checkAsset(path, href)
  }
  for (const [, src] of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g))
    checkAsset(path, src)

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
  if (/^\/insights\/[^/]+$/.test(path) && !types.includes("Article"))
    fail(path, "an insight post needs Article JSON-LD")
  if (
    /^\/insights(?:\/page\/\d+)?$/.test(path) &&
    !types.includes("CollectionPage")
  )
    fail(path, "an Insights listing needs CollectionPage JSON-LD")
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
  const destinations = new Set()
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    const url = sameSiteUrl(href, path)
    if (!url) continue
    const target = url.pathname.replace(/\/$/, "") || "/"
    if (known.has(target)) {
      destinations.add(target)
      continue
    }
    const file = join(root, target)
    if (existsSync(file) && statSync(file).isFile()) continue
    fail(path, "link to " + href + " has no page or file behind it")
  }
  internalLinks.set(path, destinations)
}

// Follow the prerendered anchor links from the homepage to detect orphan URLs.
const reachable = new Set(["/"])
for (const path of reachable) {
  for (const target of internalLinks.get(path) ?? []) {
    if (target !== "/404") reachable.add(target)
  }
}
for (const path of known)
  if (path !== "/404" && !reachable.has(path))
    fail(path, "unreachable from the homepage through HTML links")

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
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, href]) => decode(href)
)
const expectedUrls = new Set()
for (const { path } of pages) {
  if (path === "/404") continue
  const loc = path === "/" ? siteUrl : siteUrl + path
  expectedUrls.add(loc)
  if (!sitemapUrls.includes(loc)) fail("sitemap.xml", "does not list " + loc)
}
for (const url of new Set(sitemapUrls))
  if (!expectedUrls.has(url))
    fail("sitemap.xml", "lists a non-indexable URL: " + url)
if (new Set(sitemapUrls).size !== sitemapUrls.length)
  fail("sitemap.xml", "lists duplicate URLs")

const robotsTxt = existsSync(join(root, "robots.txt"))
  ? readFileSync(join(root, "robots.txt"), "utf8")
  : ""
if (!robotsTxt.includes(`Sitemap: ${siteUrl}/sitemap.xml`))
  fail("robots.txt", "does not point to the sitemap")
if (!existsSync(join(root, "404.html"))) fail("404.html", "missing")
if (!existsSync(join(root, ".htaccess")))
  fail(".htaccess", "missing from the deployment")
if (existsSync(join(root, "__spa-fallback.html")))
  fail(
    "__spa-fallback.html",
    "unused fallback must be excluded from deployment"
  )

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
