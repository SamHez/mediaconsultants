import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { useId } from "react"
import { Link } from "react-router"

import { IconBox } from "~/components/shared/icon-box"
import { PillarIcon } from "~/components/shared/pillar-icon"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos, pillarPhotos } from "~/content/images"
import type { ServicePillar } from "~/content/services"

type ServiceCardProps = {
  pillar: ServicePillar
  /** Label of the link at the bottom of the card. */
  linkLabel: string
  /** How many example services to list. 0 hides the list (compact cards). */
  examples?: number
  headingLevel?: "h2" | "h3"
}

/** A practice area with one link covering the entire card. */
export function ServiceCard({
  pillar,
  linkLabel,
  examples = 3,
  headingLevel: Heading = "h3",
}: ServiceCardProps) {
  const { photo, alt } = pillarPhotos[pillar.slug]
  const titleId = useId()

  return (
    <article className="h-full">
      <Link
        to={`/services/${pillar.slug}`}
        aria-labelledby={titleId}
        className="group/card flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors duration-200 hover:border-brand-accent/50 hover:bg-card-hover focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ResponsiveImage
          {...photos[photo]}
          alt={alt}
          ratio="16/9"
          square
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
        />
        <div className="relative flex flex-1 flex-col gap-3 px-5 pt-9 pb-5 xl:px-6">
          <IconBox className="absolute -top-6 left-5 size-12 border-4 border-white xl:left-6">
            <PillarIcon name={pillar.icon} />
          </IconBox>
          <Heading id={titleId} className="text-h3">
            {pillar.title}
          </Heading>
          <p className="text-muted-foreground">{pillar.tagline}</p>
          {examples > 0 ? (
            <ul className="flex flex-col gap-2.5 border-t pt-4">
              {pillar.services.slice(0, examples).map((service) => (
                <li key={service.name} className="flex items-start gap-2.5">
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    className="mt-0.5 size-4 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  {service.name}
                </li>
              ))}
            </ul>
          ) : null}
          <span
            aria-hidden="true"
            className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-brand-accent-strong"
          >
            {linkLabel}
            <HugeiconsIcon icon={ArrowRight02Icon} className="size-4" />
          </span>
        </div>
      </Link>
    </article>
  )
}
