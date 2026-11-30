import { CredentialsPanel } from "~/components/blocks/credentials-panel"
import { FeatureSection } from "~/components/blocks/feature-section"
import { FooterCta } from "~/components/blocks/footer-cta"
import { IntroSplit } from "~/components/blocks/intro-split"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { TeamGrid } from "~/components/blocks/team-grid"
import { PageHeader } from "~/components/shared/page-header"
import { PhotoFrame } from "~/components/shared/photo-frame"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { aboutPage } from "~/content/about"
import { processTitle, team, values } from "~/content/company"
import { headerPhoto, photos } from "~/content/images"
import { breadcrumbSchema, webPageSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]

export function meta() {
  const title = "About Media Consultants Limited | Kampala Communications Firm"
  const description =
    "Media Consultants Limited is a Kampala communications firm built on journalism and ICT. Meet our leadership and see our values and credentials."
  return buildMeta({
    title,
    description,
    path: "/about",
    jsonLd: [
      webPageSchema({
        kind: "AboutPage",
        path: "/about",
        name: title,
        description,
      }),
      breadcrumbSchema(crumbs),
    ],
  })
}

/** About, laid out after the Flux reference (D35). Copy in content/about.ts. */
export default function About() {
  return (
    <>
      <PageHeader
        eyebrow={aboutPage.header.eyebrow}
        photo={headerPhoto("about")}
        title={aboutPage.header.title}
        lead={aboutPage.header.lead}
      />
      <IntroSplit
        id="overview-title"
        eyebrow={aboutPage.overview.eyebrow}
        title={aboutPage.overview.title}
        reverse
        media={
          <PhotoFrame label={values.map((value) => value.title)}>
            <ResponsiveImage
              {...photos.researchTeam}
              alt={aboutPage.overview.photoAlt}
              ratio="4/3"
              focus="left"
            />
          </PhotoFrame>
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
        photo={{
          ...photos.strategySession,
          alt: aboutPage.processPhotoAlt,
        }}
        tone="subtle"
      />
      <CredentialsPanel id="credentials-title" />
      <FooterCta id="cta-title" />
    </>
  )
}
