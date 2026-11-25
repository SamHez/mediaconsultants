import { site } from "~/content/site"
import { organizationSchema } from "~/lib/schema"
import { absoluteUrl } from "~/lib/url"

type MetaDescriptor = Record<string, unknown>

export type PageSeo = {
  /** Full document title. Keep it under about 65 characters. */
  title: string
  /** 140 to 160 characters. */
  description: string
  /** Absolute path starting with "/", no trailing slash (use "/" for home). */
  path: string
  /** Path to a 1200x630 image in /public. Defaults to the site-wide image. */
  image?: string
  /** Keep a page out of search results (404, staging). */
  noindex?: boolean
  /** Extra JSON-LD objects for this page. The organisation is always added. */
  jsonLd?: object[]
}

export const DEFAULT_OG_IMAGE = "/og/default.png"

/** Builds the title in the standard "Topic | Company" shape. */
export function titleFor(topic: string): string {
  return `${topic} | ${site.name}`
}

/**
 * One place that produces every tag a page needs for search and sharing:
 * title, description, canonical, Open Graph, Twitter card and JSON-LD.
 */
export function buildMeta(seo: PageSeo): MetaDescriptor[] {
  const url = absoluteUrl(seo.path)
  const image = absoluteUrl(seo.image ?? DEFAULT_OG_IMAGE)

  const tags: MetaDescriptor[] = [
    { title: seo.title },
    { name: "description", content: seo.description },
    { tagName: "link", rel: "canonical", href: url },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: site.locale },
    { property: "og:title", content: seo.title },
    { property: "og:description", content: seo.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: seo.title },
    { name: "twitter:description", content: seo.description },
    { name: "twitter:image", content: image },
  ]

  if (seo.noindex) {
    tags.push({ name: "robots", content: "noindex, follow" })
  }

  // Every page describes the organisation, plus anything page-specific.
  for (const data of [organizationSchema(), ...(seo.jsonLd ?? [])]) {
    tags.push({ "script:ld+json": data })
  }

  return tags
}
