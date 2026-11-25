import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { team } from "~/content/company"
import { site } from "~/content/site"

type TeamGridProps = { id: string }

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
}

/**
 * Leadership. Shows initials until headshots arrive (Q9). Work emails stay
 * off the page until the client approves (Q5).
 */
export function TeamGrid({ id }: TeamGridProps) {
  return (
    <Section aria-labelledby={id}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          id={id}
          eyebrow="Leadership"
          title="The people accountable for your work"
          lead={`A management team with media, ICT and financial expertise, supported by ${site.registration.teamSize} specialists across our Kampala office and field operations.`}
          align="split"
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <li key={person.name} className="flex flex-col gap-4">
              <div
                className="grid aspect-square place-items-center rounded-lg bg-surface-tint text-h1 font-semibold text-primary"
                aria-hidden="true"
              >
                {initials(person.name)}
              </div>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-h3">{person.name}</h3>
                <p className="text-muted-foreground">{person.title}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
