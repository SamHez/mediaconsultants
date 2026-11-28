import { Section } from "~/components/layout/section"
import { cn } from "~/lib/utils"
import { revealStagger } from "~/lib/reveal"

type TeamGridProps = {
  id: string
  title: string
  lead?: string
  people: readonly { name: string; title: string }[]
}

/**
 * Leadership (layout after Flux, D35): heading and a line on the left, held in
 * view on wide screens; each person as a card with name and title on the
 * right. No photo boxes until headshots arrive (Q9, D31). Work emails stay off
 * the page until the client approves (Q5).
 */
export function TeamGrid({ id, title, lead, people }: TeamGridProps) {
  return (
    <Section aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
        <div className="flex flex-col items-start gap-4 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <h2 id={id} className="max-w-heading text-h2">
            {title}
          </h2>
          {lead ? (
            <p className="max-w-md text-lead text-muted-foreground">{lead}</p>
          ) : null}
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
          {people.map((person, index) => (
            <li
              key={person.name}
              className={cn(
                "flex min-h-44 flex-col justify-between gap-10 rounded-2xl bg-card p-6 shadow-card lg:p-7",
                revealStagger(index, 2)
              )}
            >
              <span
                aria-hidden="true"
                className="h-1 w-10 rounded-full bg-brand-accent"
              />
              <div className="flex flex-col gap-1">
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
