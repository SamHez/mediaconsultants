import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"

import { MediaNetworkStrip } from "~/components/blocks/media-network-strip"
import { Section } from "~/components/layout/section"
import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import { clientSectors, partnerLogos, splitClient } from "~/content/company"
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

/** Groups clients by sector and shows the logos cleared for display. */
export function SectorGrid({
  id,
  title,
  lead,
  showMediaNetwork = false,
  tone = "subtle",
}: SectorGridProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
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
              "flex flex-col overflow-hidden rounded-lg bg-card",
              revealStagger(index, 2)
            )}
          >
            <div className="flex flex-1 flex-col gap-6 p-6 lg:p-7">
              <div className="flex items-center gap-4">
                <IconBox>
                  <ContentIcon name={sector.icon} />
                </IconBox>
                <h3 className="text-h3">{sector.sector}</h3>
              </div>
              <ul className="flex flex-col gap-3.5">
                {sector.clients.map((client) => {
                  const { name, detail } = splitClient(client)
                  const logo = partnerLogos.find(
                    (partner) => partner.name === name
                  )
                  return (
                    <li key={client} className="flex items-center gap-3">
                      {logo ? (
                        <img
                          src={logo.logo}
                          alt=""
                          width={48}
                          height={48}
                          loading="lazy"
                          decoding="async"
                          className="size-12 shrink-0 rounded-sm bg-background object-contain p-1"
                        />
                      ) : (
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          className="size-4 shrink-0 text-brand-accent"
                          aria-hidden="true"
                        />
                      )}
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
            <p className="mx-6 border-t pt-5 pb-6 text-muted-foreground lg:mx-7">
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
