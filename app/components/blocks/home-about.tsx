import { Megaphone01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { Section } from "~/components/layout/section"
import { AccentTab } from "~/components/shared/accent-tab"
import { ArrowLink } from "~/components/shared/arrow-link"
import { ContentIcon } from "~/components/shared/content-icon"
import { Eyebrow } from "~/components/shared/eyebrow"
import { IconBox } from "~/components/shared/icon-box"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { SectionHeading } from "~/components/shared/section-heading"
import { facts } from "~/content/company"
import { homeAbout } from "~/content/home"
import { photos } from "~/content/images"
import { site } from "~/content/site"

/**
 * "Who we are" under the home hero: a photo on an offset navy block with the
 * tagline on a card across its corner, and beside it a short introduction, two
 * checkable facts and a link to the About page.
 */
export function HomeAbout() {
  return (
    <Section tone="subtle" aria-labelledby="about-title">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-x-24">
        <div className="relative reveal lg:col-span-6 lg:pb-5 lg:pl-5">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 hidden h-3/4 w-1/2 rounded-lg bg-surface-inverse lg:block"
          />
          <div className="relative overflow-hidden rounded-lg">
            <ResponsiveImage
              {...photos.strategySession}
              alt={homeAbout.photoAlt}
              ratio="4/3"
              focus="left"
              square
              sizes="(min-width: 1024px) 640px, 100vw"
            />
          </div>
          <AccentTab className="rounded-tr-lg" />
          <div
            data-tone="inverse"
            className="absolute bottom-3 left-3 z-10 flex items-center gap-3 rounded-lg bg-surface-inverse py-2.5 pr-4 pl-3 text-surface-inverse-foreground lg:bottom-12 lg:left-0 lg:gap-4 lg:py-4 lg:pr-7 lg:pl-5"
          >
            <HugeiconsIcon
              icon={Megaphone01Icon}
              className="size-6 shrink-0 text-brand-accent lg:size-9"
              aria-hidden="true"
            />
            <p className="font-heading text-sm leading-snug font-medium lg:text-lg">
              {site.tagline.split(" ").map((word) => (
                <span key={word} className="block">
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="flex reveal-2 flex-col gap-10 lg:col-span-6">
          <div className="flex flex-col gap-5">
            <Eyebrow>{homeAbout.eyebrow}</Eyebrow>
            <SectionHeading id="about-title" title={homeAbout.title} />
            <p className="max-w-prose text-lead text-muted-foreground">
              {homeAbout.body}
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2">
            {facts.map((fact) => (
              <li key={fact.value} className="flex items-start gap-4">
                <IconBox>
                  <ContentIcon name={fact.icon} />
                </IconBox>
                <p className="flex flex-col gap-1">
                  <span className="font-medium text-foreground">
                    {fact.value}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {fact.label}
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <ArrowLink
            href={homeAbout.link.href}
            underlined
            className="self-start"
          >
            {homeAbout.link.label}
          </ArrowLink>
        </div>
      </div>
    </Section>
  )
}
