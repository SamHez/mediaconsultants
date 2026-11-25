import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { clientSectors } from "~/content/company"

type ClientsBySectorProps = {
  id: string
  title: string
  lead?: string
  /** Show what MCL did for each sector. */
  showScope?: boolean
}

/** Clients grouped by sector. Names only until logos are cleared (Q4). */
export function ClientsBySector({
  id,
  title,
  lead,
  showScope,
}: ClientsBySectorProps) {
  return (
    <Section aria-labelledby={id}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          id={id}
          eyebrow="Our clients"
          title={title}
          lead={lead}
          align="split"
        />
        <dl className="border-b">
          {clientSectors.map((entry) => (
            <div
              key={entry.sector}
              className="grid gap-4 border-t py-7 md:grid-cols-12 md:gap-x-8"
            >
              <dt className="text-h3 md:col-span-4">{entry.sector}</dt>
              <dd className="flex flex-col gap-3 md:col-span-8">
                <ul className="flex flex-col gap-1 font-medium">
                  {entry.clients.map((client) => (
                    <li key={client}>{client}</li>
                  ))}
                </ul>
                {showScope ? (
                  <p className="text-muted-foreground">{entry.scope}</p>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
