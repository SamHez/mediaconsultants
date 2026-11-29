import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"

import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"
import type { Service } from "~/content/services"
import { cn } from "~/lib/utils"
import { revealStagger } from "~/lib/reveal"

type ServiceListProps = {
  id: string
  title: string
  lead?: string
  services: Service[]
  /** A button under the heading, e.g. a consultation with the service chosen. */
  action?: { label: string; href: string }
}

/**
 * Every service in a practice area (layout after Flux, D35): heading, a line
 * and a button on the left, held in view on wide screens; the services as
 * `rounded-lg` cards with a name and a description on the right.
 */
export function ServiceList({
  id,
  title,
  lead,
  services,
  action,
}: ServiceListProps) {
  return (
    <Section aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
        <div className="flex flex-col items-start gap-4 lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <h2 id={id} className="max-w-heading text-h2">
            {title}
          </h2>
          {lead ? (
            <p className="text-lead text-muted-foreground">{lead}</p>
          ) : null}
          {action ? (
            <ButtonLink href={action.href} className="mt-2">
              {action.label}
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                data-icon="inline-end"
                aria-hidden="true"
              />
            </ButtonLink>
          ) : null}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:gap-6">
          {services.map((service, index) => (
            <li
              key={service.name}
              className={cn(
                "flex flex-col gap-3 rounded-lg bg-card p-6 shadow-card lg:p-7",
                revealStagger(index, 2)
              )}
            >
              <h3 className="text-h3">{service.name}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
