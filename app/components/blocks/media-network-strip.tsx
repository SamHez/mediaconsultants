import { Section } from "~/components/layout/section"
import { mediaHouses } from "~/content/company"

type MediaNetworkStripProps = {
  /** Renders without its own section, for use inside another block. */
  bare?: boolean
}

/** Names of the media houses MCL places work with. Text only until logos are cleared (Q4). */
export function MediaNetworkStrip({ bare = false }: MediaNetworkStripProps) {
  const content = (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
      <h2
        id="media-network-title"
        className="text-sm font-medium text-muted-foreground lg:max-w-56"
      >
        Placements across Uganda&rsquo;s leading media
      </h2>
      <ul className="flex flex-wrap gap-x-10 gap-y-3 font-heading text-lg font-medium tracking-tight">
        {mediaHouses.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  )

  if (bare) {
    return (
      <section aria-labelledby="media-network-title" className="border-t pt-10">
        {content}
      </section>
    )
  }

  return (
    <Section
      tone="subtle"
      spacing="compact"
      aria-labelledby="media-network-title"
    >
      {content}
    </Section>
  )
}
