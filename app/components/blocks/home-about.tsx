import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { SectionHeading } from "~/components/shared/section-heading"
import { facts } from "~/content/company"
import { homeAbout } from "~/content/home"
import { photos } from "~/content/images"

/**
 * "Who we are" under the home hero: a photo on an offset navy block, and beside
 * it a short introduction, two checkable facts and a link to the About page.
 */
export function HomeAbout() {
  return (
    <Section aria-labelledby="about-title">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-x-16">
        <div className="relative pb-5 pl-5 lg:col-span-6">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-3/4 w-3/4 rounded-2xl bg-surface-inverse"
          />
          <div className="relative overflow-hidden rounded-2xl shadow-card">
            <ResponsiveImage
              {...photos.strategySession}
              alt={homeAbout.photoAlt}
              ratio="4/3"
              focus="left"
              square
              sizes="(min-width: 1024px) 640px, 100vw"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-6">
          <div className="flex flex-col gap-5">
            <p className="text-sm font-medium tracking-wide text-brand-accent-strong uppercase">
              {homeAbout.eyebrow}
            </p>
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
          <ArrowLink href={homeAbout.link.href}>
            {homeAbout.link.label}
          </ArrowLink>
        </div>
      </div>
    </Section>
  )
}
