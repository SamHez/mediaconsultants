import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Container } from "~/components/layout/container"
import { ButtonLink } from "~/components/shared/button-link"
import { RotatingText } from "~/components/shared/rotating-text"
import { homeHero } from "~/content/home"

/**
 * Home opener (D35). A navy band over the ribbons image with the headline (its
 * orange second line cycles through `homeHero.rotatingLines`), one line and
 * two actions. The three cards that follow are `HomeHighlights`.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative bg-surface-inverse"
    >
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-ribbons.webp"
          alt=""
          width={1752}
          height={897}
          decoding="async"
          fetchPriority="high"
          className="size-full animate-settle object-cover object-near-right lg:object-right"
        />
      </div>
      <Container className="relative">
        <div
          data-tone="inverse"
          className="group/section flex max-w-4xl flex-col items-start gap-6 pt-40 pb-24 text-surface-inverse-foreground lg:pt-52 lg:pb-36"
        >
          <h1 id="hero-title" className="text-display">
            <span className="block animate-rise anim-delay-100">
              {homeHero.title}
            </span>{" "}
            <span className="block animate-rise text-brand-accent-strong anim-delay-200">
              <RotatingText items={homeHero.rotatingLines} />
            </span>
          </h1>
          <p className="max-w-2xl animate-rise text-lead text-surface-inverse-foreground/80 anim-delay-300">
            {homeHero.lead}
          </p>
          <div className="mt-2 flex animate-rise flex-wrap items-center gap-3 anim-delay-400">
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
