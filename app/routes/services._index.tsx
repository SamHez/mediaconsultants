import { FooterCta } from "~/components/blocks/footer-cta"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { ServiceDirectory } from "~/components/blocks/service-directory"
import { PageHeader } from "~/components/shared/page-header"
import { headerPhoto } from "~/content/images"
import { pillars } from "~/content/services"
import { breadcrumbSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"
import { processTitle } from "~/content/company"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]

export function meta() {
  return buildMeta({
    title: "Our Services | Media Consultants Limited",
    description:
      "PR, media buying, opinion polls, websites, branding, video production and events. Four integrated practice areas, from research to execution.",
    path: "/services",
    jsonLd: [breadcrumbSchema(crumbs)],
  })
}

export default function Services() {
  return (
    <>
      <PageHeader
        breadcrumbs={crumbs}
        photo={headerPhoto("services")}
        title="Communication services, from research to results"
        lead="End-to-end communication solutions organised across four integrated practice areas, so the work moves smoothly from the first question to the final media placement."
      />
      <ServiceDirectory
        id="services-title"
        title="Choose a practice area"
        pillars={pillars}
      />
      <ProcessSteps id="process-title" title={processTitle} />
      <FooterCta
        id="cta-title"
        title="Not sure where to start?"
        lead="Book a discovery call and we will help you decide which services fit your goals."
      />
    </>
  )
}
