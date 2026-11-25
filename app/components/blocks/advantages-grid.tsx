import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { advantages } from "~/content/company"

type AdvantagesGridProps = { id: string }

/** The four reasons clients choose MCL. The heading stays in view as you read. */
export function AdvantagesGrid({ id }: AdvantagesGridProps) {
  return (
    <Section aria-labelledby={id}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeading
            id={id}
            eyebrow="Why MCL"
            title="Media practice and technology, with research behind every plan"
          />
        </div>
        <dl className="border-b lg:col-span-7">
          {advantages.map((item) => (
            <div
              key={item.title}
              className="grid gap-3 border-t py-8 md:grid-cols-5 md:gap-x-8"
            >
              <dt className="text-h3 md:col-span-2">{item.title}</dt>
              <dd className="text-muted-foreground md:col-span-3">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
