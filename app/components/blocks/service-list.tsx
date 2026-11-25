import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import type { Service } from "~/content/services"

type ServiceListProps = {
  id: string
  title: string
  services: Service[]
}

/** Every service in a practice area, as name and description pairs. */
export function ServiceList({ id, title, services }: ServiceListProps) {
  return (
    <Section tone="subtle" aria-labelledby={id}>
      <div className="flex flex-col gap-12">
        <SectionHeading id={id} eyebrow="What we do" title={title} />
        <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.name}
              className="flex flex-col gap-2 border-t pt-5"
            >
              <dt className="text-h3">{service.name}</dt>
              <dd className="text-muted-foreground">{service.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
