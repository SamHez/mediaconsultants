import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { Link } from "react-router"

import { Container } from "~/components/layout/container"
import { ButtonLink } from "~/components/shared/button-link"
import { PillarIcon } from "~/components/shared/pillar-icon"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { homeHero, homeHeroCards } from "~/content/home"
import { photos } from "~/content/images"
import { pillars } from "~/content/services"

/**
 * Home opener (D35, layout after Flux). A navy band with the headline, one
 * line and two actions, then three cards: a photo, the practice areas on
 * raised navy, and the team size on the pale accent. The navy stops partway
 * down the cards so they sit across the edge of the band.
 */
export function HomeHero() {
  const { photo, practice, media } = homeHeroCards

  return (
    <section aria-labelledby="hero-title" className="relative">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-32 overflow-hidden bg-surface-inverse lg:bottom-40"
      >
        <img
          src="/images/hero-ribbons.webp"
          alt=""
          width={1752}
          height={897}
          decoding="async"
          className="size-full object-cover object-right"
        />
      </div>
      <Container className="relative">
        <div
          data-tone="inverse"
          className="group/section flex max-w-4xl flex-col items-start gap-6 pt-32 pb-12 text-surface-inverse-foreground lg:pt-44 lg:pb-16"
        >
          <h1 id="hero-title" className="text-display">
            {homeHero.titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="max-w-xl text-lead text-surface-inverse-foreground/80">
            {homeHero.lead}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <ButtonLink
              href={homeHero.primary.href}
              size="lg"
              variant="inverse"
            >
              {homeHero.primary.label}
              <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden="true" />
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

        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {/* Photo card. The press briefing is the page's largest paint. */}
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-surface-inverse-raised md:aspect-auto md:min-h-80 lg:min-h-96">
            <div className="absolute inset-0">
              <ResponsiveImage
                {...photos.pressConference}
                alt={photo.alt}
                ratio="fill"
                square
                focus="right"
                priority
                // A wide photo cropped to a card shows far wider than the card.
                sizes="(min-width: 1024px) 910px, (min-width: 768px) 760px, 640px"
              />
            </div>
            <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-lg bg-background px-3 py-2 text-sm font-medium text-foreground">
              <PillarIcon
                name="newspaper"
                className="size-4 text-brand-accent"
              />
              {photo.caption}
            </p>
          </div>

          {/* Practice areas on raised navy. */}
          <div
            data-tone="inverse"
            className="group/section flex flex-col justify-between gap-8 rounded-2xl bg-surface-inverse-raised p-7 text-surface-inverse-foreground md:min-h-80 lg:min-h-96 lg:p-8"
          >
            <p className="flex items-baseline gap-3">
              <span className="font-heading text-display">
                {practice.value}
              </span>
              <span className="text-surface-inverse-foreground/75">
                {practice.label}
              </span>
            </p>
            <ul className="flex flex-col gap-1">
              {pillars.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    to={`/services/${pillar.slug}`}
                    className="group/row flex items-center gap-3 rounded-md py-1.5 text-sm font-medium"
                  >
                    <PillarIcon
                      name={pillar.icon}
                      className="size-4 text-brand-accent"
                    />
                    <span className="flex-1">{pillar.short}</span>
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      className="size-4 text-surface-inverse-foreground/50 transition-transform duration-150 group-hover/row:translate-x-0.5 group-hover/row:text-surface-inverse-foreground"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Where the work appears, on the pale accent. */}
          <div className="flex flex-col justify-between gap-8 rounded-2xl bg-surface-accent p-7 text-foreground md:min-h-80 lg:min-h-96 lg:p-8">
            <span
              aria-hidden="true"
              className="h-1 w-12 rounded-full bg-brand-accent"
            />
            <div className="flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">{media.label}</p>
              <ul className="flex flex-col gap-1 font-heading text-h3 lg:text-h2">
                {media.names.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground">{media.note}</p>
            </div>
            <Link
              to={media.link.href}
              className="group/link inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-medium text-primary hover:underline"
            >
              {media.link.label}
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                className="size-4 transition-transform duration-150 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
