import { CaseStudyGrid } from "~/components/blocks/case-study-grid"
import { FooterCta } from "~/components/blocks/footer-cta"
import { SectorGrid } from "~/components/blocks/sector-grid"
import { PageHeader } from "~/components/shared/page-header"
import { workPage } from "~/content/about"
import { caseStudies, caseStudyCopy } from "~/content/case-studies"
import { headerPhoto } from "~/content/images"
import { breadcrumbSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Our work", path: "/work" },
]

export function meta() {
  return buildMeta({
    title: "Our Work & Clients | Media Consultants Limited",
    description:
      "Communication work for the Ministry of Defence, Samona Products, Jomayi Property Consultants, Naalya Schools and other clients across Uganda.",
    path: "/work",
    jsonLd: [breadcrumbSchema(crumbs)],
  })
}

/** Our work, laid out after the Flux reference (D35). Copy in content/about.ts. */
export default function Work() {
  return (
    <>
      <PageHeader
        breadcrumbs={crumbs}
        photo={headerPhoto("work")}
        title={workPage.header.title}
        lead={workPage.header.lead}
      />
      <CaseStudyGrid
        id="case-studies-title"
        title={caseStudyCopy.gridTitle}
        lead={caseStudyCopy.gridLead}
        studies={caseStudies}
        linkLabel={caseStudyCopy.cardLink}
      />
      <SectorGrid
        id="clients-title"
        title={workPage.clients.title}
        lead={workPage.clients.lead}
        showMediaNetwork
      />
      <FooterCta
        id="cta-title"
        title={workPage.cta.title}
        lead={workPage.cta.lead}
      />
    </>
  )
}
