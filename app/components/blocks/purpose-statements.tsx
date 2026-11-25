import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { purpose } from "~/content/company"

type PurposeStatementsProps = { id: string }

/** Purpose, vision and mission. Wording from the 2026 profile. */
export function PurposeStatements({ id }: PurposeStatementsProps) {
  const items = [
    { label: "Purpose", text: purpose.purpose },
    { label: "Vision", text: purpose.vision },
    { label: "Mission", text: purpose.mission },
  ]
  return (
    <Section tone="subtle" aria-labelledby={id}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          id={id}
          eyebrow="What we stand for"
          title="Purpose, vision and mission"
        />
        <dl className="grid gap-10 lg:grid-cols-3 lg:gap-8">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-3 border-t-2 border-primary pt-5"
            >
              <dt className="text-h3">{item.label}</dt>
              <dd className="text-muted-foreground">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
