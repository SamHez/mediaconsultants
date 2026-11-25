import { AdvantagesGrid } from "~/components/blocks/advantages-grid"
import { ClientsBySector } from "~/components/blocks/clients-by-sector"
import { CtaBand } from "~/components/blocks/cta-band"
import { HomeHero } from "~/components/blocks/home-hero"
import { IntroStatement } from "~/components/blocks/intro-statement"
import { LedgerStrip } from "~/components/blocks/ledger-strip"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { ServiceShowcase } from "~/components/blocks/service-showcase"
import { pillars } from "~/content/services"
import { localBusinessSchema } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

export function meta() {
  return buildMeta({
    title: "Media Consultants Limited | PR & Media Agency in Kampala",
    description:
      "Kampala-based PR, media buying, research and digital agency. We help government institutions, schools and brands across Uganda get seen and trusted.",
    path: "/",
    jsonLd: [localBusinessSchema()],
  })
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <LedgerStrip />
      <IntroStatement />
      <ServiceShowcase id="services-title" pillars={pillars} />
      <ProcessSteps id="process-title" />
      <ClientsBySector
        id="clients-title"
        tone="inverse"
        title="Trusted by institutions and brands across Uganda"
      />
      <AdvantagesGrid id="advantages-title" />
      <CtaBand
        id="cta-title"
        size="large"
        title="Ready to make your message count?"
        lead="Partner with Media Consultants Limited for public relations, media campaigns, research and digital work built around your goals."
      />
    </>
  )
}
