import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { MediaNetworkStrip } from "~/components/blocks/media-network-strip"
import { Section } from "~/components/layout/section"
import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import { clientSectors, splitClient } from "~/content/company"
import { cn } from "~/lib/utils"
import { revealStagger } from "~/lib/reveal"

type SectorGridProps = {
  id: string
  title: string
  lead?: string
  /** Adds the media-house names under the cards. */
  showMediaNetwork?: boolean
  tone?: "default" | "subtle"
}

/**
 * Clients grouped by sector (layout after Flux, D35): a centred heading, then
 * `rounded-2xl` cards, two across. Each card: a tinted icon box beside the sector title, the clients as a chevron list (name, then a lighter detail
 * line), and what we did in a tinted strip at the foot. Names only: no logos here (Q4; the Ministry of Defence logo is never shown, D42).
 */
export function SectorGrid({
  id,
  title,
  lead,
  showMediaNetwork = false,
  tone = "subtle",
}: SectorGridProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="mx-auto flex max-w-2xl reveal flex-col items-center gap-4 text-center">
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {lead ? (
          <p className="text-lead text-muted-foreground">{lead}</p>
        ) : null}
      </div>

      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6">
        {clientSectors.map((sector, index) => (
          <li
            key={sector.sector}
            className={cn(
              "flex flex-col rounded-2xl bg-surface-tint shadow-card",
              revealStagger(index, 2)
            )}
          >
            <div className="flex flex-1 flex-col gap-6 rounded-2xl bg-card p-6 lg:p-7">
              <div className="flex items-center gap-4">
                <IconBox>
                  <ContentIcon name={sector.icon} />
                </IconBox>
                <h3 className="text-sm font-medium tracking-wider uppercase">
                  {sector.sector}
                </h3>
              </div>
              <ul className="flex flex-col gap-3.5">
                {sector.clients.map((client) => {
                  const { name, detail } = splitClient(client)
                  return (
                    <li key={client} className="flex items-start gap-2.5">
                      <HugeiconsIcon
                        icon={ArrowRight01Icon}
                        className="mt-0.5 size-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <span className="flex flex-col gap-0.5">
                        <span className="font-medium">{name}</span>
                        {detail ? (
                          <span className="text-sm text-muted-foreground">
                            {detail}
                          </span>
                        ) : null}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <p className="px-6 py-4 text-sm text-muted-foreground lg:px-7">
              {sector.scope}
            </p>
          </li>
        ))}
      </ul>

      {showMediaNetwork ? (
        <div className="mt-12 lg:mt-16">
          <MediaNetworkStrip bare />
        </div>
      ) : null}
    </Section>
  )
}
