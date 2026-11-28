import { useLocation, type Location } from "react-router"

import { CaseStudyBody } from "~/components/blocks/case-study-body"
import { FooterCta } from "~/components/blocks/footer-cta"
import { NotFound } from "~/components/blocks/not-found"
import { ServiceCardGrid } from "~/components/blocks/service-card-grid"
import { PageHeader } from "~/components/shared/page-header"
import { Badge } from "~/components/ui/badge"
import { caseStudyCopy, getCaseStudy } from "~/content/case-studies"
import { headerPhoto } from "~/content/images"
import { getPillar } from "~/content/services"
import { breadcrumbSchema } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

/** The case study for an address like /work/samona-products. */
function slugFrom(pathname: string) {
  return pathname.split("/").filter(Boolean).pop() ?? ""
}

export function meta({ location }: { location: Location }) {
  const study = getCaseStudy(slugFrom(location.pathname))
  if (!study) return [{ title: "Page not found | Media Consultants Limited" }]
  const path = `/work/${study.slug}`
  return buildMeta({
    title: study.seo.title,
    description: study.seo.description,
    path,
    jsonLd: [
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Our work", path: "/work" },
        { name: study.client, path },
      ]),
    ],
  })
}

/** One case study (spec: docs/04_pages/04_work.md). Content in content/case-studies.ts. */
export default function CaseStudyPage() {
  const study = getCaseStudy(slugFrom(useLocation().pathname))
  // Only visible studies are routed here, so this is a type guard.
  if (!study) return <NotFound />

  const pillars = study.pillars.flatMap((slug) => getPillar(slug) ?? [])

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Our work", path: "/work" },
          { name: study.client, path: `/work/${study.slug}` },
        ]}
        title={study.client}
        lead={study.summary}
        photo={headerPhoto("work")}
        actions={
          <>
            <Badge variant="inverse">{study.sector}</Badge>
            {pillars.map((pillar) => (
              <Badge key={pillar.slug} variant="inverse">
                {pillar.short}
              </Badge>
            ))}
          </>
        }
      />
      <CaseStudyBody study={study} />
      <ServiceCardGrid
        id="related-services-title"
        title={caseStudyCopy.relatedTitle}
        pillars={pillars}
        linkLabel={caseStudyCopy.relatedLinkLabel}
      />
      <FooterCta
        id="cta-title"
        title={caseStudyCopy.ctaTitle}
        lead={caseStudyCopy.ctaLead}
      />
    </>
  )
}
