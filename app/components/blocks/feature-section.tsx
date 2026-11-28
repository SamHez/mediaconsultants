import { Section } from "~/components/layout/section"
import { FeatureGrid } from "~/components/shared/feature-grid"
import type { IconName } from "~/content/icons"

type FeatureSectionProps = {
  id: string
  title: string
  lead?: string
  items: readonly { title: string; icon: IconName; description: string }[]
  columns?: 2 | 3 | 4
  tone?: "default" | "subtle" | "inverse"
}

/**
 * A centred heading over a grid of icon cards (layout after Flux, D35). Used
 * for purpose, vision and mission, and for the core values.
 */
export function FeatureSection({
  id,
  title,
  lead,
  items,
  columns = 3,
  tone = "default",
}: FeatureSectionProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {lead ? (
          <p className="text-lead text-muted-foreground group-data-[tone=inverse]/section:text-surface-inverse-foreground/75">
            {lead}
          </p>
        ) : null}
      </div>
      <FeatureGrid
        items={items}
        columns={columns}
        cards
        className="mt-12 lg:mt-16"
      />
    </Section>
  )
}
