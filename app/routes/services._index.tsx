import { FooterCta } from "~/components/blocks/footer-cta"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { ServiceBento } from "~/components/blocks/service-bento"
import { PageHeader } from "~/components/shared/page-header"
import { processTitle } from "~/content/company"
import { headerPhoto } from "~/content/images"
import { pillars, servicesPage } from "~/content/services"
import { breadcrumbSchema, webPageSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]

export function meta() {
  const title = "Communication Services in Uganda | Media Consultants Limited"
  const description =
    "PR, media buying, opinion polls, websites, branding, video production and events. Four integrated practice areas, from research to execution."
  return buildMeta({
    title,
    description,
    path: "/services",
    jsonLd: [
      webPageSchema({
        kind: "CollectionPage",
        path: "/services",
        name: title,
        description,
      }),
      breadcrumbSchema(crumbs),
    ],
  })
}

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow={servicesPage.header.eyebrow}
        photo={headerPhoto("services")}
        title={servicesPage.header.title}
        lead={servicesPage.header.lead}
      />
      <ServiceBento
        id="services-title"
        title={servicesPage.list.title}
        pillars={pillars}
        linkLabel={servicesPage.list.linkLabel}
        layout="stack"
      />
      <ProcessSteps id="process-title" title={processTitle} />
      <FooterCta id="cta-title" />
    </>
  )
}
