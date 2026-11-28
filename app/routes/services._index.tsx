import { FooterCta } from "~/components/blocks/footer-cta"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { ServiceBento } from "~/components/blocks/service-bento"
import { PageHeader } from "~/components/shared/page-header"
import { processTitle } from "~/content/company"
import { headerPhoto } from "~/content/images"
import { pillars, servicesPage } from "~/content/services"
import { breadcrumbSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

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
        title={servicesPage.header.title}
        lead={servicesPage.header.lead}
      />
      <ServiceBento
        id="services-title"
        title={servicesPage.list.title}
        lead={servicesPage.list.lead}
        pillars={pillars}
        linkLabel={servicesPage.list.linkLabel}
        layout="stack"
      />
      <ProcessSteps
        id="process-title"
        title={processTitle}
        lead={servicesPage.processLead}
      />
      <FooterCta
        id="cta-title"
        title={servicesPage.cta.title}
        lead={servicesPage.cta.lead}
      />
    </>
  )
}
