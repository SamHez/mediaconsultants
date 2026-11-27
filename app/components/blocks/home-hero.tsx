import { RiArrowRightLine } from "@remixicon/react"

import { Container } from "~/components/layout/container"
import { ButtonLink } from "~/components/shared/button-link"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos } from "~/content/images"
import { site } from "~/content/site"

/**
 * Home opener. A full-bleed press-briefing photograph fills the section, with
 * a navy overlay (surface-inverse) so the white headline stays readable. The
 * section is pulled up behind the floating header, which is 68px tall (12px
 * top padding plus the 56px island), so the photo runs to the top of the
 * window. The speaker sits on the right of the photo, so the crop keeps the
 * right edge and the text sits over the darker left side. The photo is the
 * page's largest paint, so it loads first.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-112 items-center overflow-hidden bg-surface-inverse text-surface-inverse-foreground lg:min-h-128"
    >
      {/* Decorative background: the h1 carries the meaning, so no alt text. */}
      <div className="absolute inset-0">
        <ResponsiveImage
          {...photos.pressConference}
          alt=""
          ratio="fill"
          square
          focus="right"
          priority
          className="bg-surface-inverse"
        />
      </div>
      {/* Even wash on small screens, where text spans the photo; a left-to-right fade on wide ones. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-surface-inverse/75 lg:bg-transparent lg:bg-linear-to-r lg:from-surface-inverse/90 lg:via-surface-inverse/60 lg:to-surface-inverse/10"
      />

      <Container className="relative">
        <div className="flex flex-col gap-8 pt-28 pb-16 lg:w-7/12 lg:pt-32 lg:pr-10 lg:pb-20">
          <h1 id="hero-title" className="text-display">
            Strategic communication.{" "}
            <span className="text-surface-inverse-foreground/70">
              Measurable impact.
            </span>
          </h1>
          <p className="max-w-xl text-lead text-surface-inverse-foreground/80">
            {site.name} is a Kampala media, public relations and digital agency.
            We help government institutions, schools and growing brands shape
            public perception, earn coverage and reach the right audiences.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" size="lg" variant="inverse">
              Start a project
              <RiArrowRightLine aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="inverse-outline">
              Explore our services
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
