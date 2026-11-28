import { MediaNetworkStrip } from "~/components/blocks/media-network-strip"
import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import { SectionHeading } from "~/components/shared/section-heading"
import { clientSectors, splitClient } from "~/content/company"

type SectorGridProps = {
  id: string
  title: string
  lead?: string
  link?: { label: string; href: string }
  /** Adds the media-house names under the cards. */
  showMediaNetwork?: boolean
  tone?: "default" | "subtle"
}

/**
 * Clients grouped by sector, as cards with a sector icon. Names come from the
 * company profile; no logos until they are cleared (Q3, Q4).
 */
export function SectorGrid({
  id,
  title,
  lead,
  link,
  showMediaNetwork = false,
  tone = "subtle",
}: SectorGridProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="flex flex-col gap-12 lg:gap-14">
        <SectionHeading
          id={id}
          title={title}
          lead={lead}
          align="split"
          action={
            link ? <ArrowLink href={link.href}>{link.label}</ArrowLink> : null
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {clientSectors.map((sector) => (
            <li
              key={sector.sector}
              className="flex flex-col gap-5 rounded-lg border bg-card p-6"
            >
              <IconBox>
                <ContentIcon name={sector.icon} />
              </IconBox>
              <h3 className="text-h3">{sector.sector}</h3>
              <ul className="flex flex-col gap-2.5">
                {sector.clients.map((client) => {
                  const { name, detail } = splitClient(client)
                  return (
                    <li key={client} className="flex flex-col gap-0.5">
                      <span className="font-medium">{name}</span>
                      {detail ? (
                        <span className="text-sm text-muted-foreground">
                          {detail}
                        </span>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
              <p className="mt-auto border-t pt-4 text-sm text-muted-foreground">
                {sector.scope}
              </p>
            </li>
          ))}
        </ul>
        {showMediaNetwork ? <MediaNetworkStrip bare /> : null}
      </div>
    </Section>
  )
}
