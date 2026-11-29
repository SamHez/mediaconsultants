import { HugeiconsIcon } from "@hugeicons/react"
import {
  Call02Icon,
  Clock01Icon,
  Location01Icon,
  Mail01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"

import { ArrowLink } from "~/components/shared/arrow-link"
import { ContactMethod } from "~/components/shared/contact-method"
import { contactPage } from "~/content/contact"
import { site } from "~/content/site"

/** Phone, WhatsApp, email, address and opening hours, one card row each. */
export function ContactDetails() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-h3">{contactPage.details.title}</h2>
        <p className="text-muted-foreground">{contactPage.details.lead}</p>
      </div>
      <ul className="flex flex-col gap-3">
        <ContactMethod
          icon={<HugeiconsIcon icon={Call02Icon} />}
          label="Phone"
          value={site.phone.display}
          href={`tel:${site.phone.tel}`}
        />
        <ContactMethod
          icon={<HugeiconsIcon icon={WhatsappIcon} className="text-whatsapp" />}
          label="WhatsApp"
          value={site.phone.display}
          href={site.phone.whatsapp}
          external
        />
        <ContactMethod
          icon={<HugeiconsIcon icon={Mail01Icon} />}
          label="Email"
          value={site.email}
          href={`mailto:${site.email}`}
        />
        <ContactMethod
          icon={<HugeiconsIcon icon={Location01Icon} />}
          label="Head office"
          value={site.address.full}
        />
        <ContactMethod
          icon={<HugeiconsIcon icon={Clock01Icon} />}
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
      </ul>
      <ArrowLink href={site.address.mapsUrl} external>
        {contactPage.details.directions}
      </ArrowLink>
    </div>
  )
}
