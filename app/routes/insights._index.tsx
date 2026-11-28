import { FooterCta } from "~/components/blocks/footer-cta"
import { InsightsGrid } from "~/components/blocks/insights-grid"
import { PageHeader } from "~/components/shared/page-header"
import { headerPhoto } from "~/content/images"
import { insightsCopy, postsByDate } from "~/content/insights"
import { breadcrumbSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Insights", path: "/insights" },
]

export function meta() {
  return buildMeta({
    title: "Insights | Media Consultants Limited",
    description:
      "Practical articles on media relations, crisis communication, public opinion research and digital work in Uganda, from Media Consultants Limited.",
    path: "/insights",
    jsonLd: [breadcrumbSchema(crumbs)],
  })
}

/** The Insights index (spec: docs/04_pages/06_insights.md). */
export default function Insights() {
  return (
    <>
      <PageHeader
        breadcrumbs={crumbs}
        photo={headerPhoto("insights")}
        title={insightsCopy.header.title}
        lead={insightsCopy.header.lead}
      />
      <InsightsGrid
        id="posts-title"
        title={insightsCopy.listTitle}
        posts={postsByDate}
        linkLabel={insightsCopy.cardLink}
        featureFirst
      />
      <FooterCta
        id="cta-title"
        title={insightsCopy.ctaTitle}
        lead={insightsCopy.ctaLead}
      />
    </>
  )
}
