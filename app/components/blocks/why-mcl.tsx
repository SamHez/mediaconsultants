import { Section } from "~/components/layout/section"
import { Eyebrow } from "~/components/shared/eyebrow"
import { FeatureGrid } from "~/components/shared/feature-grid"
import { advantages } from "~/content/company"
import { homeWhy } from "~/content/home"

type WhyMclProps = { id: string }

/**
 * The navy proof section (layout after Flux, D35): centred heading, then the
 * four advantages as raised cards. No testimonials until real quotes exist.
 */
export function WhyMcl({ id }: WhyMclProps) {
  return (
    <Section tone="inverse" aria-labelledby={id}>
      <div className="mx-auto flex max-w-2xl reveal flex-col items-center gap-4 text-center">
        <Eyebrow>{homeWhy.eyebrow}</Eyebrow>
        <h2 id={id} className="text-h2">
          {homeWhy.title}
        </h2>
        <p className="text-lead text-surface-inverse-foreground/75">
          {homeWhy.lead}
        </p>
      </div>

      <FeatureGrid
        items={advantages}
        columns={2}
        cards
        className="mt-12 lg:mt-16"
      />
    </Section>
  )
}
