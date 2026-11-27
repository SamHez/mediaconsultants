import { useSearchParams } from "react-router"

import { ContactDetails } from "~/components/blocks/contact-details"
import { ContactForm } from "~/components/blocks/contact-form"
import { CredentialsPanel } from "~/components/blocks/credentials-panel"
import { Section } from "~/components/layout/section"
import { PageHeader } from "~/components/shared/page-header"
import { serviceOptions } from "~/lib/contact-schema"
import { breadcrumbSchema, localBusinessSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"
import { headerPhoto } from "~/content/images"
import { site } from "~/content/site"

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]

export function meta() {
  return buildMeta({
    title: "Contact Us | Media Consultants Limited",
    description: `Talk to Media Consultants Limited. ${site.address.full}. Call or WhatsApp ${site.phone.display}.`,
    path: "/contact",
    jsonLd: [localBusinessSchema(), breadcrumbSchema(crumbs)],
  })
}

export default function Contact() {
  const [params] = useSearchParams()
  const requested = params.get("service")
  const defaultService =
    serviceOptions.find((o) => o.value === requested)?.value ?? "general"

  return (
    <>
      <PageHeader
        breadcrumbs={crumbs}
        photo={headerPhoto("contact")}
        title="Tell us about your project"
        lead="Send a brief and we will come back to you. You can also call, WhatsApp or visit our Kampala office."
      />
      <Section spacing="compact" aria-label="Enquiry form and contact details">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-16">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <h2 className="mb-6 text-h3">Send an enquiry</h2>
            <ContactForm key={defaultService} defaultService={defaultService} />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-5">
            <ContactDetails />
          </div>
        </div>
      </Section>
      <CredentialsPanel id="credentials-title" tone="subtle" />
    </>
  )
}
