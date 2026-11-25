import { AdvantagesGrid } from "~/components/blocks/advantages-grid"
import { ClientsBySector } from "~/components/blocks/clients-by-sector"
import { CtaBand } from "~/components/blocks/cta-band"
import { HomeHero } from "~/components/blocks/home-hero"
import { IntroSplit } from "~/components/blocks/intro-split"
import { MediaNetworkStrip } from "~/components/blocks/media-network-strip"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { ServiceDirectory } from "~/components/blocks/service-directory"
import { ArrowLink } from "~/components/shared/arrow-link"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos } from "~/content/images"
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
      <MediaNetworkStrip />
      <IntroSplit
        id="about-title"
        eyebrow="Who we are"
        title="Journalism and technology, working as your communications team"
        media={
          <ResponsiveImage
            {...photos.teamMeeting}
            alt="Four women at a meeting table in a bright office, listening to a colleague speak"
            ratio="4/5"
            focus="right"
          />
        }
      >
        <p>
          MCL is a full-service media consultancy and strategic communications
          firm based in Kampala. Every campaign begins with a situation
          assessment, audience analysis and clear business objectives.
        </p>
        <p>
          We are a trusted extension of our clients&rsquo; teams, whether that
          means managing an institution&rsquo;s reputation, buying national
          media space or building a website.
        </p>
        <ArrowLink href="/about">About MCL</ArrowLink>
      </IntroSplit>
      <ServiceDirectory
        id="services-title"
        eyebrow="What we do"
        title="Four practice areas, one accountable team"
        lead="From the first research question to the final media placement, the work stays with one team."
        pillars={pillars}
        tone="subtle"
      />
      <ProcessSteps id="process-title" />
      <ClientsBySector
        id="clients-title"
        title="Trusted by institutions and brands across Uganda"
      />
      <AdvantagesGrid id="advantages-title" />
      <CtaBand
        id="cta-title"
        title="Ready to make your message count?"
        lead="Partner with Media Consultants Limited for public relations, media campaigns, research and digital work built around your goals."
      />
    </>
  )
}
