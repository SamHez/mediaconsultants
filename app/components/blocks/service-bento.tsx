import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, Tick02Icon } from "@hugeicons/core-free-icons"

import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { ButtonLink } from "~/components/shared/button-link"
import { Eyebrow } from "~/components/shared/eyebrow"
import { IconBox } from "~/components/shared/icon-box"
import { PillarIcon } from "~/components/shared/pillar-icon"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos, pillarPhotos } from "~/content/images"
import type { ServicePillar } from "~/content/services"
import { revealStagger } from "~/lib/reveal"
import { cn } from "~/lib/utils"

type ServiceBentoProps = {
  id: string
  eyebrow?: string
  title: string
  lead?: string
  pillars: ServicePillar[]
  linkLabel: string
  /**
   * "bento" (Home): one wide card, then the other practice areas in a row.
   * "stack" (Services): every card wide, photo side alternating, with the
   * full service list in two columns.
   */
  layout?: "bento" | "stack"
}

/**
 * The practice areas as a card grid (layout after Flux, D35): centred heading,
 * then a wide card and a row of three cards. The wide card puts the copy beside
 * a photo; each row card has its photo across the top, the icon beside the title
 * and summary, and the link at the foot. The "stack" layout makes every card
 * wide for the Services page.
 */
export function ServiceBento({
  id,
  eyebrow,
  title,
  lead,
  pillars,
  linkLabel,
  layout = "bento",
}: ServiceBentoProps) {
  const stack = layout === "stack"
  return (
    <Section tone="subtle" aria-labelledby={id}>
      <div className="mx-auto flex max-w-2xl reveal flex-col items-center gap-4 text-center">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {lead ? (
          <p className="text-lead text-muted-foreground">{lead}</p>
        ) : null}
      </div>

      <ul
        className={cn(
          "mt-12 grid gap-4 lg:mt-16 lg:gap-6",
          stack ? "lg:grid-cols-2" : "lg:grid-cols-3"
        )}
      >
        {pillars.map((pillar, index) => {
          const wide = stack || index === 0
          const reversed = stack && index % 2 === 1
          const { photo, alt } = pillarPhotos[pillar.slug]
          const href = `/services/${pillar.slug}`
          const zoom =
            "[&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover/card:[&_img]:scale-105"

          return (
            <li
              key={pillar.slug}
              className={cn(
                wide ? (stack ? "lg:col-span-2" : "lg:col-span-3") : null,
                wide ? "reveal" : revealStagger(index - 1)
              )}
            >
              {wide ? (
                <article className="group/card flex h-full flex-col overflow-hidden rounded-lg bg-card transition-colors duration-200 hover:bg-card-hover lg:grid lg:grid-cols-2">
                  <div
                    className={cn(
                      "flex flex-col items-start gap-5 p-7 sm:p-8 lg:justify-center lg:p-14",
                      reversed && "lg:order-2"
                    )}
                  >
                    <IconBox>
                      <PillarIcon name={pillar.icon} />
                    </IconBox>
                    <h3 className="text-title">{pillar.title}</h3>
                    <p className="max-w-md text-muted-foreground">
                      {pillar.tagline}
                    </p>
                    <ul
                      className={cn(
                        "flex flex-col gap-2.5",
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
                      <HugeiconsIcon
                        icon={ArrowRight02Icon}
                        data-icon="inline-end"
                        aria-hidden="true"
                      />
                    </ButtonLink>
                  </div>
                  <div
                    className={cn(
                      "aspect-16/9 lg:aspect-auto lg:min-h-96",
                      reversed && "lg:order-1"
                    )}
                  >
                    <ResponsiveImage
                      {...photos[photo]}
                      alt={alt}
                      ratio="fill"
                      square
                      // Stacked on a phone the photo sits under the text, so the tab takes the
                      // card's bottom corner; beside the text it takes the outer top corner.
                      accent={reversed ? "bl" : "br"}
                      accentLg={reversed ? "tl" : "tr"}
                      className={zoom}
                      sizes="(min-width: 1024px) 700px, 100vw"
                    />
                  </div>
                </article>
              ) : (
                // Photo across the top, then the icon beside the title and
                // summary, with the link at the foot.
                <article className="group/card flex h-full flex-col overflow-hidden rounded-lg bg-card transition-colors duration-200 hover:bg-card-hover">
                  <ResponsiveImage
                    {...photos[photo]}
                    alt={alt}
                    ratio="16/9"
                    square
                    className={zoom}
                    sizes="(min-width: 1024px) 480px, 100vw"
                  />
                  <div className="flex flex-1 flex-col gap-6 p-6 lg:p-7">
                    <div className="flex items-start gap-4">
                      <IconBox>
                        <PillarIcon name={pillar.icon} />
                      </IconBox>
                      <div className="flex flex-col gap-2">
                        <h3 className="text-h3">{pillar.title}</h3>
                        <p className="text-muted-foreground">
                          {pillar.tagline}
                        </p>
                      </div>
                    </div>
                    <ArrowLink href={href} className="mt-auto">
                      {linkLabel}
                      <span className="sr-only"> {pillar.short}</span>
                    </ArrowLink>
                  </div>
                </article>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
