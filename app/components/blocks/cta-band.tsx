import { RiPhoneLine, RiWhatsappLine } from "@remixicon/react"

import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"
import { Eyebrow } from "~/components/shared/eyebrow"
import { SectionHeading } from "~/components/shared/section-heading"
import { site } from "~/content/site"

type CtaBandProps = {
  id: string
  title: string
  lead: string
  /** Where the main button goes. Defaults to the contact page. */
  primaryHref?: string
  primaryLabel?: string
  /** "large" sets the title at display size. Use it once, on the home page. */
  size?: "default" | "large"
}

/** Closing call to action on the blue band: one main action, two ways to call. */
export function CtaBand({
  id,
  title,
  lead,
  primaryHref = "/contact",
  primaryLabel = "Request a proposal",
  size = "default",
}: CtaBandProps) {
  const actions = (
    <div className="flex flex-wrap gap-3">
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
  )

  if (size === "large") {
    return (
      <Section tone="brand" aria-labelledby={id}>
        <div className="flex flex-col gap-12 lg:py-8">
          <Eyebrow>Work with us</Eyebrow>
          <h2 id={id} className="max-w-5xl text-display">
            {title}
          </h2>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-x-12">
            <p className="max-w-xl text-lead lg:col-span-6">{lead}</p>
            <div className="flex flex-col gap-6 lg:col-span-6 lg:items-end">
              {actions}
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex items-center gap-2 text-lg font-medium underline-offset-4 hover:underline"
              >
                <RiPhoneLine className="size-5" aria-hidden="true" />
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </Section>
    )
  }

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
        <div className="lg:col-span-5 lg:flex lg:justify-end">{actions}</div>
      </div>
    </Section>
  )
}
