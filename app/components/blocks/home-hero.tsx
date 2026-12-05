import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Container } from "~/components/layout/container"
import { ButtonLink } from "~/components/shared/button-link"
import { PillarIcon } from "~/components/shared/pillar-icon"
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
        sizes="100vw"
        width={1440}
        height={720}
        alt=""
        decoding="async"
        fetchPriority="high"
        className="home-hero-photos pointer-events-none absolute inset-x-0 bottom-28 h-64 w-full object-cover object-center opacity-25 motion-safe:animate-settle sm:bottom-8 sm:h-80 lg:bottom-0 lg:h-[27rem] lg:opacity-40"
      />
      <Container className="relative pt-36 pb-24 sm:pt-40 sm:pb-28 lg:pt-52 lg:pb-16">
        <div
          data-tone="inverse"
          className="group/section mx-auto flex max-w-5xl flex-col items-center gap-4 text-center text-surface-inverse-foreground lg:gap-5"
        >
          <h1 id="hero-title" className="reveal text-display font-medium">
            <span className="block">{homeHero.title}</span>{" "}
            <span className="block text-brand-accent-strong">
              <RotatingText items={homeHero.rotatingLines} />
            </span>
          </h1>
          <p className="reveal-2 max-w-2xl text-lead text-surface-inverse-foreground/90">
            {homeHero.lead}
          </p>
          <div className="reveal-3 mt-1 flex flex-wrap items-center justify-center gap-3">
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
        <div
          data-tone="inverse"
          className="reveal mt-10 grid items-center text-surface-inverse-foreground lg:mt-18 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-4"
        >
          <div className="hidden flex-wrap items-center gap-x-3 gap-y-2 lg:flex">
            <p className="flex items-center gap-3 text-sm font-medium whitespace-nowrap text-white/85">
              <span>
                Trusted by{" "}
                <strong className="text-brand-accent">
                  {homeHero.clientCount}
                </strong>{" "}
                clients
              </span>
              <span aria-hidden="true" className="h-px w-5 bg-brand-accent" />
            </p>
            <ul
              aria-label="Selected clients"
              className="flex flex-wrap items-center gap-y-2 text-sm font-medium"
            >
              {homeHero.featuredClients.map((name) => (
                <li
                  key={name}
                  className="whitespace-nowrap not-first:ml-2.5 not-first:border-l not-first:border-brand-accent/65 not-first:pl-2.5"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <ul
            aria-label="Service highlights"
            className="grid grid-cols-3 divide-x divide-white/20 rounded-xl border border-white/20 bg-surface-inverse/55 text-center text-xs leading-snug font-medium sm:text-sm lg:grid-cols-[max-content_minmax(0,1fr)_minmax(0,1fr)]"
          >
            {homeHero.highlights.map(({ icon, label }) => (
              <li
                key={label}
                className="flex flex-col items-center justify-center gap-1.5 px-2 py-3 sm:flex-row sm:gap-2 sm:text-left lg:first:px-3 lg:first:whitespace-nowrap"
              >
                <PillarIcon
                  name={icon}
                  className="size-5 shrink-0 text-brand-accent"
                />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
