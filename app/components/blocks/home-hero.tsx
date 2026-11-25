import { RiArrowRightLine } from "@remixicon/react"

import { Container } from "~/components/layout/container"
import { ButtonLink } from "~/components/shared/button-link"
import { Eyebrow } from "~/components/shared/eyebrow"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos } from "~/content/images"
import { site } from "~/content/site"

/**
 * Home opener. Large type on the left; on wide screens the photograph runs to
 * the right edge of the window with square corners. The photo is the page's
 * largest paint, so it loads first.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-background"
    >
      <Container>
        <div className="flex flex-col gap-8 py-14 sm:py-20 lg:w-7/12 lg:py-20 lg:pr-10">
          <Eyebrow dateline>Media · PR · Digital</Eyebrow>
          <h1 id="hero-title" className="text-display">
            Strategic communication.{" "}
            <span className="text-primary">Measurable impact.</span>
          </h1>
          <p className="max-w-xl text-lead text-muted-foreground">
            {site.name} is a Kampala media, public relations and digital agency.
            We help government institutions, schools and growing brands shape
            public perception, earn coverage and reach the right audiences.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg">
              Start a project
              <RiArrowRightLine aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="outline">
              Explore our services
            </ButtonLink>
          </div>
        </div>
      </Container>

      {/* Stacked under the text on small screens, bleeding off the right edge on wide ones. */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-5/12">
        <ResponsiveImage
          {...photos.pressBriefing}
          alt="A reporter holding a microphone at a press event, with two people in conversation beside him"
          ratio="fill"
          square
          focus="third"
          priority
          sizes="(min-width: 1024px) 70vw, 100vw"
          className="aspect-4/3 lg:aspect-auto"
        />
      </div>
    </section>
  )
}
