import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, Tick02Icon } from "@hugeicons/core-free-icons"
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

/**
 * One practice area as a card: photo, icon, title, summary, a few example
 * services and a link. The whole card is clickable through the title link.
 */
export function ServiceCard({
  pillar,
  linkLabel,
  examples = 3,
  headingLevel: Heading = "h3",
}: ServiceCardProps) {
  const { photo, alt } = pillarPhotos[pillar.slug]

  return (
    <article className="group/card relative flex h-full flex-col overflow-hidden rounded-lg bg-card transition-colors duration-200 hover:bg-card-hover">
      <ResponsiveImage
        {...photos[photo]}
        alt={alt}
        ratio="16/9"
        square
        className="[&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover/card:[&_img]:scale-105"
        sizes="(min-width: 768px) 400px, 100vw"
      />
      <div className="flex flex-1 flex-col gap-5 p-6 lg:p-7">
        <div className="flex items-start gap-4">
          <IconBox>
            <PillarIcon name={pillar.icon} />
          </IconBox>
          <div className="flex flex-col gap-1.5">
            <Heading className="text-h3">
              <Link
                prefetch="intent"
                to={`/services/${pillar.slug}`}
                className="rounded-sm after:absolute after:inset-0"
              >
                {pillar.title}
              </Link>
            </Heading>
            <p className="text-muted-foreground">{pillar.tagline}</p>
          </div>
        </div>
        {examples > 0 ? (
          <ul className="flex flex-col gap-2.5 border-t pt-5">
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
          className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-primary"
        >
          {linkLabel}
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            className="size-4 transition-transform duration-150 group-hover/card:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  )
}
