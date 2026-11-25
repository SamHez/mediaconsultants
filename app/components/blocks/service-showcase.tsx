import { RiArrowRightLine } from "@remixicon/react"
import { useState } from "react"
import { Link } from "react-router"

import { Section } from "~/components/layout/section"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { SectionHeading } from "~/components/shared/section-heading"
import { photos, pillarPhotos } from "~/content/images"
import type { ServicePillar } from "~/content/services"
import { cn } from "~/lib/utils"

type ServiceShowcaseProps = {
  id: string
  pillars: ServicePillar[]
}

/**
 * The four practice areas as a directory. On wide screens, pointing at or
 * tabbing to a row swaps the large photograph beside it. The photograph is
 * decoration, so every row stays a plain link and the list works without it.
 */
export function ServiceShowcase({ id, pillars }: ServiceShowcaseProps) {
  const [active, setActive] = useState(0)

  return (
    <Section aria-labelledby={id}>
      <div className="flex flex-col gap-14">
        <SectionHeading
          id={id}
          eyebrow="What we do"
          title="Four practice areas, one accountable team"
          lead="From the first research question to the final media placement, the work stays with one team."
          align="split"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-12">
          <ul className="border-b lg:col-span-7">
            {pillars.map((pillar, index) => (
              <li key={pillar.slug} className="border-t">
                <Link
                  to={`/services/${pillar.slug}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group flex items-start justify-between gap-6 rounded-sm py-9 outline-offset-4"
                >
                  <span className="flex flex-col gap-3">
                    <span
                      className={cn(
                        "text-h2 transition-colors",
                        "text-foreground",
                        // Only wide screens have the hover-and-photo behaviour.
                        active === index && "lg:text-primary"
                      )}
                    >
                      {pillar.title}
                    </span>
                    <span className="max-w-xl text-muted-foreground">
                      {pillar.summary}
                    </span>
                  </span>
                  <RiArrowRightLine
                    className={cn(
                      "mt-2 size-7 shrink-0 transition-all duration-200",
                      "text-muted-foreground",
                      active === index && "lg:translate-x-1 lg:text-primary"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div
            className="relative hidden lg:col-span-5 lg:block"
            aria-hidden="true"
          >
            <div className="sticky top-28 aspect-4/5 overflow-hidden bg-muted">
              {pillars.map((pillar, index) => {
                const entry = pillarPhotos[pillar.slug]
                return (
                  <div
                    key={pillar.slug}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-300",
                      active === index ? "opacity-100" : "opacity-0"
                    )}
                  >
                    <ResponsiveImage
                      {...photos[entry.photo]}
                      alt=""
                      ratio="fill"
                      square
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="rounded-none"
                    />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
