import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { values } from "~/content/company"

type ValuesListProps = { id: string }

/** The four core values with a line on what each means. */
export function ValuesList({ id }: ValuesListProps) {
  return (
    <Section aria-labelledby={id}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          id={id}
          eyebrow="Our values"
          title="How we behave with clients and audiences"
          align="split"
        />
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value.title}
              className="flex flex-col gap-2 border-t pt-5"
            >
              <dt className="text-h3">{value.title}</dt>
              <dd className="text-muted-foreground">{value.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
