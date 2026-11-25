import { Container } from "~/components/layout/container"
import { clientSectors } from "~/content/company"
import { pillars } from "~/content/services"
import { site } from "~/content/site"

/**
 * Four facts, each one true and checkable: team size, practice areas,
 * sectors served and the registration number. Set like a ledger so
 * procurement readers find them without asking.
 */
export function LedgerStrip() {
  const facts = [
    {
      value: String(site.registration.teamSize),
      label: "specialists across media, research, creative and ICT",
    },
    {
      value: String(pillars.length),
      label: "practice areas, delivered by one accountable team",
    },
    {
      value: String(clientSectors.length),
      label: "sectors served: public service, goods, property and education",
    },
    {
      value: site.registration.companyNumber,
      label: "company registration number",
    },
  ]

  return (
    <section aria-label="MCL at a glance" className="border-y bg-background">
      <Container>
        <dl className="grid grid-cols-2 gap-x-6 lg:grid-cols-4 lg:gap-x-0">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-2 py-8 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="order-2 max-w-56 text-sm text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="order-1 text-h1 text-foreground tabular-nums">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
