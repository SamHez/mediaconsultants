import { Section } from "~/components/layout/section"
import { mediaHouses } from "~/content/company"

/** Names of the media houses MCL places work with. Text only until logos are cleared (Q4). */
export function MediaNetworkStrip() {
  return (
    <Section
      tone="subtle"
      spacing="compact"
      aria-labelledby="media-network-title"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <h2
          id="media-network-title"
          className="text-sm font-medium text-muted-foreground lg:max-w-56"
        >
          Placements across Uganda&rsquo;s leading media
        </h2>
        <ul className="flex flex-wrap gap-x-10 gap-y-3 text-lg font-semibold tracking-tight">
          {mediaHouses.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
