import { ClientsBySector } from "~/components/blocks/clients-by-sector"
import { CtaBand } from "~/components/blocks/cta-band"
import { MediaNetworkStrip } from "~/components/blocks/media-network-strip"
import { PageHeader } from "~/components/shared/page-header"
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

export default function Work() {
  return (
    <>
      <PageHeader
        breadcrumbs={crumbs}
        photo={headerPhoto("work")}
        title="Work for institutions and brands across Uganda"
        lead="We partner with respected organisations in government, defence, education, real estate and consumer manufacturing."
      />
      <ClientsBySector id="clients-title" title="Clients by sector" showScope />
      <MediaNetworkStrip />
      <CtaBand
        id="cta-title"
        title="Have a project like these?"
        lead="Tell us about your goals and we will outline how we would approach them."
        primaryLabel="Request a proposal"
      />
    </>
  )
}
