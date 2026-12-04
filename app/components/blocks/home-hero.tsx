import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Container } from "~/components/layout/container"
import { ButtonLink } from "~/components/shared/button-link"
import { RotatingText } from "~/components/shared/rotating-text"
import { homeHero } from "~/content/home"

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-surface-inverse"
    >
      <div aria-hidden="true" className="home-hero-backdrop absolute inset-0" />
      <img
        aria-hidden="true"
        src="/images/hero-media-768.webp"
        srcSet="/images/hero-media-768.webp 768w, /images/hero-media-1440.webp 1440w"
        sizes="(min-width: 1440px) 1440px, 100vw"
        width={1440}
        height={720}
        alt=""
        decoding="async"
        className="home-hero-photos pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-56 w-full max-w-[90rem] object-cover object-center opacity-30 sm:h-72 lg:h-96 lg:opacity-45"
      />
      <Container className="relative">
        <div
          data-tone="inverse"
          className="group/section mx-auto flex max-w-5xl flex-col items-center gap-4 pt-32 pb-14 text-center text-surface-inverse-foreground lg:gap-5 lg:pt-40 lg:pb-20"
        >
          <h1 id="hero-title" className="text-display font-semibold">
            <span className="block">{homeHero.title}</span>{" "}
            <span className="block text-brand-accent-strong">
              <RotatingText items={homeHero.rotatingLines} />
            </span>
          </h1>
          <p className="max-w-2xl text-lead text-surface-inverse-foreground/90">
            {homeHero.lead}
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={homeHero.primary.href} size="lg" variant="cta">
              {homeHero.primary.label}
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                data-icon="inline-end"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink
              href={homeHero.secondary.href}
              size="lg"
              variant="inverse-outline"
            >
              {homeHero.secondary.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
