import { Section } from "~/components/layout/section"
import { Eyebrow } from "~/components/shared/eyebrow"
import { FeatureGrid } from "~/components/shared/feature-grid"
import { advantages } from "~/content/company"
import { homeWhy } from "~/content/home"

type WhyMclProps = { id: string }

export function WhyMcl({ id }: WhyMclProps) {
  return (
    <Section tone="inverse" aria-labelledby={id}>
      <div className="reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <Eyebrow>{homeWhy.eyebrow}</Eyebrow>
        <h2 id={id} className="text-h2">
          {homeWhy.title}
        </h2>
      </div>

      <FeatureGrid
        items={advantages}
        columns={2}
        cards
        inlineIcon
        className="mt-12 lg:mt-16"
      />
    </Section>
  )
}
