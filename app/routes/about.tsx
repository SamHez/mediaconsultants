import { CredentialsPanel } from "~/components/blocks/credentials-panel"
import { FeatureSection } from "~/components/blocks/feature-section"
import { FooterCta } from "~/components/blocks/footer-cta"
import { IntroSplit } from "~/components/blocks/intro-split"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { TeamGrid } from "~/components/blocks/team-grid"
import { PageHeader } from "~/components/shared/page-header"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { aboutPage } from "~/content/about"
import { processTitle, team, values } from "~/content/company"
import { headerPhoto, photos } from "~/content/images"
import { breadcrumbSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]

export function meta() {
  return buildMeta({
    title: "About Us | Media Consultants Limited",
    description:
      "Media Consultants Limited is a Kampala communications firm built on journalism and ICT. Meet our leadership and see our values and credentials.",
    path: "/about",
    jsonLd: [breadcrumbSchema(crumbs)],
  })
}

/** About, laid out after the Flux reference (D35). Copy in content/about.ts. */
export default function About() {
  return (
    <>
      <PageHeader
        breadcrumbs={crumbs}
        photo={headerPhoto("about")}
        title={aboutPage.header.title}
        lead={aboutPage.header.lead}
      />
      <IntroSplit
        id="overview-title"
        title={aboutPage.overview.title}
        media={
          <ResponsiveImage
            {...photos.researchTeam}
            alt={aboutPage.overview.photoAlt}
            ratio="4/5"
            focus="left"
            className="rounded-2xl"
          />
        }
      >
        <p className="text-lead">{aboutPage.overview.body}</p>
      </IntroSplit>
      <FeatureSection
        id="purpose-title"
        title={aboutPage.purpose.title}
        items={aboutPage.purpose.items}
        columns={3}
        tone="subtle"
      />
      <FeatureSection
        id="values-title"
        title={aboutPage.values.title}
        lead={aboutPage.values.lead}
        items={values}
        columns={4}
        tone="inverse"
      />
      <TeamGrid
        id="team-title"
        title={aboutPage.team.title}
        lead={aboutPage.team.lead}
        people={team}
      />
      <ProcessSteps
        id="process-title"
        title={processTitle}
        lead={aboutPage.processLead}
        photo={{
          ...photos.strategySession,
          alt: "Three colleagues leaning over a table of printed photographs and laptops, with a view of Kampala behind them",
        }}
        tone="subtle"
      />
      <CredentialsPanel id="credentials-title" />
      <FooterCta
        id="cta-title"
        title={aboutPage.cta.title}
        lead={aboutPage.cta.lead}
      />
    </>
  )
}
