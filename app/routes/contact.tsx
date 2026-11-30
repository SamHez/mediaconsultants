import { useSearchParams } from "react-router"

import { ContactDetails } from "~/components/blocks/contact-details"
import { ContactForm } from "~/components/blocks/contact-form"
import { LocationMap } from "~/components/blocks/location-map"
import { Section } from "~/components/layout/section"
import { PageHeader } from "~/components/shared/page-header"
import { contactPage } from "~/content/contact"
import { headerPhoto } from "~/content/images"
import { site } from "~/content/site"
import { serviceOptions } from "~/lib/contact-schema"
import {
  breadcrumbSchema,
  localBusinessSchema,
  webPageSchema,
  type Crumb,
} from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]

export function meta() {
  const title = "Contact Media Consultants Limited | Kampala Office"
  const description = `Contact Media Consultants Limited about PR, media and digital work. ${site.address.street}, ${site.address.city}. Call or WhatsApp ${site.phone.display}.`
  return buildMeta({
    title,
    description,
    path: "/contact",
    jsonLd: [
      webPageSchema({
        kind: "ContactPage",
        path: "/contact",
        name: title,
        description,
      }),
      localBusinessSchema(),
      breadcrumbSchema(crumbs),
    ],
  })
}

/** Contact: the form in a card beside the contact details (D35). */
export default function Contact() {
  const [params] = useSearchParams()
  const requested = params.get("service")
  const defaultService =
    serviceOptions.find((o) => o.value === requested)?.value ?? "general"

  return (
    <>
      <PageHeader
        eyebrow={contactPage.header.eyebrow}
        photo={headerPhoto("contact")}
        title={contactPage.header.title}
        lead={contactPage.header.lead}
      />
      <Section tone="subtle" aria-label="Enquiry form and contact details">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-x-12">
          <div className="order-2 rounded-lg bg-card p-6 sm:p-8 lg:order-1 lg:col-span-7 lg:p-10">
            <h2 className="text-h3">{contactPage.form.title}</h2>
            <p className="mt-2 mb-8 text-muted-foreground">
              {contactPage.form.lead}
            </p>
            <ContactForm key={defaultService} defaultService={defaultService} />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <ContactDetails />
          </div>
        </div>
      </Section>
      <LocationMap id="map-title" />
    </>
  )
}
