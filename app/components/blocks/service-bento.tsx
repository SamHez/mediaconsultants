import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon } from "@hugeicons/core-free-icons"

import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { ButtonLink } from "~/components/shared/button-link"
import { IconBox } from "~/components/shared/icon-box"
import { PillarIcon } from "~/components/shared/pillar-icon"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos, pillarPhotos } from "~/content/images"
import type { ServicePillar } from "~/content/services"
import { cn } from "~/lib/utils"

type ServiceBentoProps = {
  id: string
  title: string
  lead?: string
  pillars: ServicePillar[]
  linkLabel: string
  /**
   * "bento" (Home): wide, half, half, wide, with three example services.
   * "stack" (Services): every card wide, photo side alternating, with the
   * full service list in two columns.
   */
  layout?: "bento" | "stack"
}

/**
 * The practice areas as a card grid (layout after Flux, D35): centred heading,
 * then a wide card, two half cards and a second wide card. Wide cards put the
 * copy beside a photo; half cards put the photo under the copy. The "stack"
 * layout makes every card wide for the Services page.
 */
export function ServiceBento({
  id,
  title,
  lead,
  pillars,
  linkLabel,
  layout = "bento",
}: ServiceBentoProps) {
  const stack = layout === "stack"
  return (
    <Section tone="subtle" aria-labelledby={id}>
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {lead ? (
          <p className="text-lead text-muted-foreground">{lead}</p>
        ) : null}
      </div>

      <ul className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-2 lg:gap-6">
        {pillars.map((pillar, index) => {
          const wide = stack || index === 0 || index === pillars.length - 1
          const reversed = stack ? index % 2 === 1 : wide && index !== 0
          const { photo, alt } = pillarPhotos[pillar.slug]
          const href = `/services/${pillar.slug}`

          return (
            <li key={pillar.slug} className={cn(wide && "lg:col-span-2")}>
              <article
                className={cn(
                  "flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-card",
                  wide && "lg:grid lg:grid-cols-2"
                )}
              >
                <div
                  className={cn(
                    "flex flex-col items-start gap-5 p-7 sm:p-8",
                    wide && "lg:justify-center lg:p-14",
                    reversed && "lg:order-2"
                  )}
                >
                  <IconBox>
                    <PillarIcon name={pillar.icon} />
                  </IconBox>
                  <h3 className={wide ? "text-h2" : "text-h3"}>
                    {pillar.title}
                  </h3>
                  <p className="max-w-md text-muted-foreground">
                    {pillar.summary}
                  </p>
                  {wide ? (
                    <>
                      <ul
                        className={cn(
                          "flex flex-col gap-2.5 text-sm",
                          stack && "sm:grid sm:grid-cols-2 sm:gap-x-6"
                        )}
                      >
                        {(stack
                          ? pillar.services
                          : pillar.services.slice(0, 3)
                        ).map((service) => (
                          <li
                            key={service.name}
                            className="flex items-start gap-2.5"
                          >
                            <HugeiconsIcon
                              icon={Tick02Icon}
                              className="mt-0.5 size-4 shrink-0 text-brand-accent"
                              aria-hidden="true"
                            />
                            {service.name}
                          </li>
                        ))}
                      </ul>
                      <ButtonLink href={href} className="mt-3">
                        {linkLabel}
                        <span className="sr-only"> {pillar.short}</span>
                      </ButtonLink>
                    </>
                  ) : (
                    <ArrowLink href={href}>
                      {linkLabel}
                      <span className="sr-only"> {pillar.short}</span>
                    </ArrowLink>
                  )}
                </div>
                <div
                  className={cn(
                    wide
                      ? "aspect-16/9 lg:aspect-auto lg:min-h-96"
                      : "mt-auto px-7 pb-7 sm:px-8 sm:pb-8",
                    reversed && "lg:order-1"
                  )}
                >
                  <ResponsiveImage
                    {...photos[photo]}
                    alt={alt}
                    ratio={wide ? "fill" : "16/9"}
                    square={wide}
                    className={wide ? undefined : "rounded-xl"}
                    sizes="(min-width: 1024px) 700px, 100vw"
                  />
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
