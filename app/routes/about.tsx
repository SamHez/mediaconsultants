import { CredentialsPanel } from "~/components/blocks/credentials-panel"
import { FooterCta } from "~/components/blocks/footer-cta"
import { IntroSplit } from "~/components/blocks/intro-split"
import { ProcessSteps } from "~/components/blocks/process-steps"
import { PurposeStatements } from "~/components/blocks/purpose-statements"
import { TeamGrid } from "~/components/blocks/team-grid"
import { ValuesList } from "~/components/blocks/values-list"
import { PageHeader } from "~/components/shared/page-header"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { headerPhoto, photos } from "~/content/images"
import { breadcrumbSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"
import { processTitle } from "~/content/company"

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

export default function About() {
  return (
    <>
      <PageHeader
        breadcrumbs={crumbs}
        photo={headerPhoto("about")}
        title="A strategic extension of your communications team"
        lead="Media Consultants Limited is a full-service media consultancy and strategic communications firm in Kampala, built on journalism and modern information and communication technology."
      />
      <IntroSplit
        id="overview-title"
        title="Every campaign starts with evidence"
        media={
          <ResponsiveImage
            {...photos.researchTeam}
            alt="Three colleagues going through printed charts and a laptop at a meeting table"
            ratio="4/5"
            focus="left"
          />
        }
      >
        <p>
          We begin with a situation assessment, audience analysis and clear
          business objectives. Whether we are managing an institution&rsquo;s
          reputation, buying space across Uganda&rsquo;s leading print and
          broadcast networks or building a digital platform, we aim for
          communication that moves audiences and produces results you can
          verify.
        </p>
      </IntroSplit>
      <PurposeStatements id="purpose-title" />
      <ValuesList id="values-title" />
      <TeamGrid id="team-title" />
      <ProcessSteps id="process-title" title={processTitle} />
      <CredentialsPanel id="credentials-title" tone="subtle" />
      <FooterCta
        id="cta-title"
        title="Work with a team that answers for results"
        lead="Tell us what you want to achieve and we will recommend where to start."
      />
    </>
  )
}
