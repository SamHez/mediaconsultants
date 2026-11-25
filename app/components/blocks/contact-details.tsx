import {
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiTimeLine,
  RiWhatsappLine,
} from "@remixicon/react"

import { ContactMethod } from "~/components/shared/contact-method"
import { ArrowLink } from "~/components/shared/arrow-link"
import { site } from "~/content/site"

/** Phone, WhatsApp, email, address and opening hours. */
export function ContactDetails() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-h3">Contact details</h2>
      <dl className="flex flex-col gap-6">
        <ContactMethod
          icon={<RiPhoneLine />}
          label="Phone"
          value={site.phone.display}
          href={`tel:${site.phone.tel}`}
        />
        <ContactMethod
          icon={<RiWhatsappLine />}
          label="WhatsApp"
          value={site.phone.display}
          href={site.phone.whatsapp}
          external
        />
        <ContactMethod
          icon={<RiMailLine />}
          label="Email"
          value={site.email}
          href={`mailto:${site.email}`}
        />
        <ContactMethod
          icon={<RiMapPinLine />}
          label="Head office"
          value={site.address.full}
        />
        <ContactMethod
          icon={<RiTimeLine />}
          label="Opening hours"
          value={
            <span className="flex flex-col">
              {site.hours.map((h) => (
                <span key={h.days}>
                  {h.days}: {h.time}
                </span>
              ))}
            </span>
          }
        />
      </dl>
      <ArrowLink href={site.address.mapsUrl} external>
        Get directions
      </ArrowLink>
    </div>
  )
}
