import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"
import { CheckList } from "~/components/shared/check-list"
import { Eyebrow } from "~/components/shared/eyebrow"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos } from "~/content/images"
import { site } from "~/content/site"

const trustPoints = [
  `Registered company, Reg. No. ${site.registration.companyNumber}`,
  `${site.registration.teamSize} media, research and ICT specialists`,
  "Clients in government, education, real estate and manufacturing",
]

/** Home page opener. The image is the page's largest paint, so it loads first. */
export function HomeHero() {
  return (
    <Section aria-labelledby="hero-title" spacing="compact">
      <div className="grid gap-12 py-6 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:py-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <Eyebrow>Media · PR · Digital</Eyebrow>
          <h1 id="hero-title" className="max-w-display text-display">
            Strategic communication. Measurable impact.
          </h1>
          <p className="max-w-prose text-lead text-muted-foreground">
            {site.name} is a Kampala media, public relations and digital agency.
            We help government institutions, schools and growing brands shape
            public perception, earn coverage and reach the right audiences.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              Start a project
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="outline">
              Explore our services
            </ButtonLink>
          </div>
          <CheckList items={trustPoints} />
        </div>
        <div className="animate-rise lg:col-span-5">
          <ResponsiveImage
            {...photos.pressBriefing}
            alt="A reporter holding a microphone at a press event, with two people in conversation beside him"
            ratio="4/3"
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>
      </div>
    </Section>
  )
}
