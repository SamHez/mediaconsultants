import { Section } from "~/components/layout/section"
import { ServiceCard } from "~/components/shared/service-card"
import type { ServicePillar } from "~/content/services"

type ServiceCardGridProps = {
  id: string
  title: string
  pillars: ServicePillar[]
  linkLabel: string
}

/**
 * A row of compact practice-area cards, used for "Other practice areas" at
 * the foot of each pillar page. Three across from `md`.
 */
export function ServiceCardGrid({
  id,
  title,
  pillars,
  linkLabel,
}: ServiceCardGridProps) {
  return (
    <Section tone="subtle" aria-labelledby={id}>
      <h2 id={id} className="text-h2">
        {title}
      </h2>
      <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:gap-6">
        {pillars.map((pillar) => (
          <li key={pillar.slug}>
            <ServiceCard pillar={pillar} linkLabel={linkLabel} examples={0} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
