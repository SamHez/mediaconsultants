import {
  RiComputerLine,
  RiMovie2Line,
  RiNewspaperLine,
  RiSurveyLine,
} from "@remixicon/react"

import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { SectionHeading } from "~/components/shared/section-heading"
import type { PillarIcon, ServicePillar } from "~/content/services"

const icons: Record<PillarIcon, typeof RiNewspaperLine> = {
  newspaper: RiNewspaperLine,
  survey: RiSurveyLine,
  computer: RiComputerLine,
  movie: RiMovie2Line,
}

type ServiceDirectoryProps = {
  id: string
  pillars: ServicePillar[]
  eyebrow?: string
  title: string
  lead?: string
  /** Hide the service names for a shorter list (for example "other services"). */
  compact?: boolean
  tone?: "default" | "subtle"
}

/** The four practice areas as a directory of full-width rows. */
export function ServiceDirectory({
  id,
  pillars,
  eyebrow,
  title,
  lead,
  compact,
  tone,
}: ServiceDirectoryProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          id={id}
          eyebrow={eyebrow}
          title={title}
          lead={lead}
          align="split"
        />
        <ul className="border-b">
          {pillars.map((pillar) => {
            const Icon = icons[pillar.icon]
            return (
              <li
                key={pillar.slug}
                className="grid gap-6 border-t py-8 md:grid-cols-12 md:gap-x-8"
              >
                <div className="flex gap-4 md:col-span-5">
                  <Icon
                    className="mt-1 size-6 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-h3">{pillar.title}</h3>
                    <p className="text-muted-foreground">{pillar.summary}</p>
                  </div>
                </div>
                {compact ? null : (
                  <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground md:col-span-5">
                    {pillar.services.map((service) => (
                      <li key={service.name}>{service.name}</li>
                    ))}
                  </ul>
                )}
                <div
                  className={
                    compact
                      ? "md:col-span-3 md:col-start-10 md:text-right"
                      : "md:col-span-2 md:text-right"
                  }
                >
                  <ArrowLink href={`/services/${pillar.slug}`}>
                    Explore
                    <span className="sr-only"> {pillar.short}</span>
                  </ArrowLink>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
