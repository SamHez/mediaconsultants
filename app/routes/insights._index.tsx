import { Link, useLocation, type Location } from "react-router"

import { FooterCta } from "~/components/blocks/footer-cta"
import { InsightsGrid } from "~/components/blocks/insights-grid"
import { PageHeader } from "~/components/shared/page-header"
import { headerPhoto } from "~/content/images"
import { insightPages, insightsCopy } from "~/content/insights"
import { breadcrumbSchema, webPageSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"
import { cn } from "~/lib/utils"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Insights", path: "/insights" },
]

function pageIndex(pathname: string) {
  return Math.max(
    0,
    insightPages.findIndex(({ path }) => path === pathname.replace(/\/$/, ""))
  )
}

export function meta({ location }: { location: Location }) {
  const index = pageIndex(location.pathname)
  const { path } = insightPages[index]
  const title =
    index === 0
      ? "Insights on Media and PR in Uganda | Media Consultants Limited"
      : `Media and PR Insights in Uganda, Page ${index + 1} | MCL`
  const description =
    index === 0
      ? "Practical articles on media relations, crisis communication, public opinion research and digital work in Uganda, from Media Consultants Limited."
      : `Browse page ${index + 1} of Media Consultants Limited’s articles on media relations, crisis communication, public opinion research and digital work in Uganda.`
  return buildMeta({
    title,
    description,
    path,
    jsonLd: [
      webPageSchema({
        kind: "CollectionPage",
        path,
        name: title,
        description,
      }),
      breadcrumbSchema(
        index === 0 ? crumbs : [...crumbs, { name: `Page ${index + 1}`, path }]
      ),
    ],
  })
}

/** The Insights index (spec: docs/04_pages/06_insights.md). */
export default function Insights() {
  const index = pageIndex(useLocation().pathname)

  return (
    <>
      <PageHeader
        eyebrow={insightsCopy.header.eyebrow}
        photo={headerPhoto("insights")}
        title={insightsCopy.header.title}
        lead={insightsCopy.header.lead}
      />
      <InsightsGrid
        id="posts-title"
        title={insightsCopy.listTitle}
        posts={insightPages[index].posts}
        linkLabel={insightsCopy.cardLink}
        tone="subtle"
      >
        {insightPages.length > 1 ? (
          <nav
            aria-label="Insights pages"
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {insightPages.map(({ path }, page) => (
              <Link
                key={path}
                to={path}
                aria-label={`Page ${page + 1}`}
                aria-current={page === index ? "page" : undefined}
                className={cn(
                  "grid size-11 place-items-center rounded-md border text-sm font-medium transition-colors",
                  page === index
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background hover:bg-surface-accent"
                )}
              >
                {page + 1}
              </Link>
            ))}
          </nav>
        ) : null}
      </InsightsGrid>
      <FooterCta id="cta-title" title={insightsCopy.ctaTitle} />
    </>
  )
}
