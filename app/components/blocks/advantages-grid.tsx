import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { advantages } from "~/content/company"

type AdvantagesGridProps = { id: string }

/** The four reasons clients choose MCL, as plain text blocks. */
export function AdvantagesGrid({ id }: AdvantagesGridProps) {
  return (
    <Section tone="subtle" aria-labelledby={id}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          id={id}
          eyebrow="Why MCL"
          title="Media practice and technology, with research behind every plan"
          align="split"
        />
        <dl className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {advantages.map((item) => (
            <div key={item.title} className="flex flex-col gap-2 border-t pt-5">
              <dt className="text-h3">{item.title}</dt>
              <dd className="text-muted-foreground">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
