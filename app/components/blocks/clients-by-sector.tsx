import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { clientSectors } from "~/content/company"
import { cn } from "~/lib/utils"

type ClientsBySectorProps = {
  id: string
  title: string
  lead?: string
  /** Show what MCL did for each sector. */
  showScope?: boolean
  tone?: "default" | "inverse"
}

/** "Name (detail)" becomes a large name and a smaller detail line. */
function splitClient(client: string) {
  const open = client.indexOf(" (")
  if (open === -1) return { name: client, detail: "" }
  return {
    name: client.slice(0, open),
    detail: client.slice(open + 2).replace(/\)$/, ""),
  }
}

/**
 * Clients grouped by sector, with the names set large. Names only until logos
 * are cleared (Q4). Works on white or on the dark inverse tone.
 */
export function ClientsBySector({
  id,
  title,
  lead,
  showScope,
  tone,
}: ClientsBySectorProps) {
  const inverse = tone === "inverse"
  const muted = inverse
    ? "text-surface-inverse-foreground/70"
    : "text-muted-foreground"

  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="flex flex-col gap-14">
        <SectionHeading
          id={id}
          eyebrow="Our clients"
          title={title}
          lead={lead}
          align="split"
        />
        <dl className="border-b border-current/20">
          {clientSectors.map((entry) => (
            <div
              key={entry.sector}
              className="grid gap-5 border-t border-current/20 py-10 lg:grid-cols-12 lg:gap-x-12"
            >
              <dt
                className={cn(
                  "text-label uppercase lg:col-span-3 lg:pt-3",
                  muted
                )}
              >
                {entry.sector}
              </dt>
              <dd className="flex flex-col gap-6 lg:col-span-9">
                <ul className="flex flex-col gap-5">
                  {entry.clients.map((client) => {
                    const { name, detail } = splitClient(client)
                    return (
                      <li key={client} className="flex flex-col gap-1">
                        <span className="text-h2">{name}</span>
                        {detail ? (
                          <span className={cn("text-base", muted)}>
                            {detail}
                          </span>
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
                {showScope ? (
                  <p className={cn("max-w-prose", muted)}>{entry.scope}</p>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
