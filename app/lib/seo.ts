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
  /** What the page is, for Open Graph. Posts use "article". */
  type?: "website" | "article"
  /** ISO date an article was published. Only used with `type: "article"`. */
  publishedTime?: string
  /** Describes the share image for people who cannot see it. */
  imageAlt?: string
  /** Keep a page out of search results (404, staging). */
  noindex?: boolean
  /** Extra JSON-LD objects for this page. The organisation is always added. */
  jsonLd?: object[]
}

export const DEFAULT_OG_IMAGE = "/og/default.png"
const DEFAULT_OG_ALT =
  "Media Consultants Limited: Inform. Engage. Transform. Media, public relations and digital communications in Kampala."

/** Lets search engines show full-size image previews and full text snippets. */
const INDEX_DIRECTIVES =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"

/**
 * One place that produces every tag a page needs for search and sharing:
 * title, description, canonical, Open Graph, Twitter card and JSON-LD.
 */
export function buildMeta(seo: PageSeo): MetaDescriptor[] {
  const url = absoluteUrl(seo.path)
  const image = absoluteUrl(seo.image ?? DEFAULT_OG_IMAGE)
  const imageAlt = seo.imageAlt ?? DEFAULT_OG_ALT
  const type = seo.type ?? "website"

  const tags: MetaDescriptor[] = [
    { title: seo.title },
    { name: "description", content: seo.description },
    { tagName: "link", rel: "canonical", href: url },
    {
      name: "robots",
      content: seo.noindex ? "noindex, follow" : INDEX_DIRECTIVES,
    },
    { property: "og:type", content: type },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: site.locale },
    { property: "og:title", content: seo.title },
    { property: "og:description", content: seo.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: seo.title },
    { name: "twitter:description", content: seo.description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: imageAlt },
  ]

  if (type === "article" && seo.publishedTime) {
    tags.push({
      property: "article:published_time",
      content: seo.publishedTime,
    })
  }

  // Every page describes the organisation, plus anything page-specific.
  for (const data of [organizationSchema(), ...(seo.jsonLd ?? [])]) {
    tags.push({ "script:ld+json": data })
  }

  return tags
}
