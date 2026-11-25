import { RiWhatsappLine } from "@remixicon/react"

import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"
import { SectionHeading } from "~/components/shared/section-heading"
import { site } from "~/content/site"

type CtaBandProps = {
  id: string
  title: string
  lead: string
  /** Where the main button goes. Defaults to the contact page. */
  primaryHref?: string
  primaryLabel?: string
}

/** Closing call to action. Blue band with one main and one secondary action. */
export function CtaBand({
  id,
  title,
  lead,
  primaryHref = "/contact",
  primaryLabel = "Request a proposal",
}: CtaBandProps) {
  return (
    <Section tone="brand" aria-labelledby={id}>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-12">
        <div className="lg:col-span-7">
          <SectionHeading
            id={id}
            eyebrow="Work with us"
            title={title}
            lead={lead}
          />
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <ButtonLink href={primaryHref} variant="inverse" size="lg">
            {primaryLabel}
          </ButtonLink>
          <ButtonLink
            href={site.phone.whatsapp}
            external
            variant="inverse-outline"
            size="lg"
          >
            <RiWhatsappLine aria-hidden="true" />
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
