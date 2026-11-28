import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { SectionHeading } from "~/components/shared/section-heading"
import { contactPage } from "~/content/contact"
import { site } from "~/content/site"

type LocationMapProps = { id: string }

/**
 * Where to find the office: a short heading with the address and a link to
 * Google Maps, then the map itself in a rounded frame. The embed loads only
 * when it scrolls near the screen.
 */
export function LocationMap({ id }: LocationMapProps) {
  const query = encodeURIComponent(
    `${site.address.street}, ${site.address.city}, ${site.address.country}`
  )

  return (
    <Section aria-labelledby={id}>
      <div className="grid reveal gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-12">
        <div className="lg:col-span-7">
          <SectionHeading
            id={id}
            title={contactPage.map.title}
            lead={contactPage.map.lead}
          />
        </div>
        <div className="lg:col-span-5 lg:justify-self-end">
          <ArrowLink href={site.address.mapsUrl} external>
            {contactPage.map.link}
          </ArrowLink>
        </div>
      </div>
      <div className="mt-10 h-96 reveal-2 overflow-hidden rounded-2xl bg-muted shadow-card lg:mt-12 lg:h-120">
        <iframe
          title={`Map showing ${site.name} at ${site.address.street}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="size-full border-0"
        />
      </div>
    </Section>
  )
}
