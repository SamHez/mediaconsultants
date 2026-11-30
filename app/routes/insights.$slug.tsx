import { useLocation, type Location } from "react-router"

import { FooterCta } from "~/components/blocks/footer-cta"
import { InsightArticle } from "~/components/blocks/insight-article"
import { InsightsGrid } from "~/components/blocks/insights-grid"
import { NotFound } from "~/components/blocks/not-found"
import { PageHeader } from "~/components/shared/page-header"
import { Badge } from "~/components/ui/badge"
import { photos } from "~/content/images"
import {
  formatPostDate,
  getPost,
  insightsCopy,
  postsByDate,
} from "~/content/insights"
import { getPillar } from "~/content/services"
import { articleSchema, breadcrumbSchema } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

/** The post for an address like /insights/crisis-communication-the-first-24-hours. */
function slugFrom(pathname: string) {
  return pathname.split("/").filter(Boolean).pop() ?? ""
}

export function meta({ location }: { location: Location }) {
  const post = getPost(slugFrom(location.pathname))
  if (!post) return [{ title: "Page not found | Media Consultants Limited" }]
  const path = `/insights/${post.slug}`
  // Search results cut a title off at about 65 characters, so the short
  // brand suffix is added only when it fits.
  const withBrand = `${post.title} | MCL`
  return buildMeta({
    title: withBrand.length <= 65 ? withBrand : post.title,
    description: post.description,
    path,
    type: "article",
    publishedTime: post.date,
    jsonLd: [
      articleSchema({ ...post, image: photos[post.cover].src }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Insights", path: "/insights" },
        { name: post.title, path },
      ]),
    ],
  })
}

/** One Insights post (spec: docs/04_pages/06_insights.md). Content in content/insights.ts. */
export default function InsightPostPage() {
  const post = getPost(slugFrom(useLocation().pathname))
  // Only visible posts are routed here, so this is a type guard.
  if (!post) return <NotFound />

  const more = postsByDate.filter((p) => p.slug !== post.slug).slice(0, 3)
  const pillar = getPillar(post.pillar)

  return (
    <>
      <PageHeader
        eyebrow={insightsCopy.header.eyebrow}
        title={post.title}
        lead={post.description}
        // The cover photo runs behind the header under the navy wash (D26).
        photo={photos[post.cover]}
        actions={
          <>
            {pillar ? <Badge variant="inverse">{pillar.short}</Badge> : null}
            <p className="text-sm text-surface-inverse-foreground/80">
              {insightsCopy.byline} {post.author} ·{" "}
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </p>
          </>
        }
      />
      <InsightArticle post={post} />
      <InsightsGrid
        id="more-title"
        title={insightsCopy.moreTitle}
        posts={more}
        linkLabel={insightsCopy.cardLink}
        tone="subtle"
      />
      <FooterCta id="cta-title" title={insightsCopy.ctaTitle} />
    </>
  )
}
