import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight02Icon,
  Call02Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"

import { Container } from "~/components/layout/container"
import { ButtonLink } from "~/components/shared/button-link"
import { contactPrompts, primaryCta, site } from "~/content/site"

type FooterCtaProps = {
  id: string
  title: string
  lead?: string
  /** Where the main button goes, e.g. the contact form with a service chosen. */
  briefHref?: string
}

/**
 * The closing call to action (layout after Flux, D35): a rounded navy panel
 * inside the content width, just above the light footer. Heading and a line
 * on the left; the main button, WhatsApp and the phone number on the right.
 * Every page ends with it except Contact.
 */
export function FooterCta({
  id,
  title,
  lead,
  briefHref = primaryCta.href,
}: FooterCtaProps) {
  return (
    <section aria-labelledby={id} className="py-(--section-y-compact)">
      <Container>
        <div
          data-tone="inverse"
          className="group/section grid gap-10 rounded-3xl bg-surface-inverse px-6 py-12 text-surface-inverse-foreground sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:px-16 lg:py-16"
        >
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 id={id} className="max-w-heading text-h2">
              {title}
            </h2>
            {lead ? (
              <p className="max-w-md text-surface-inverse-foreground/75">
                {lead}
              </p>
            ) : null}
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-6 lg:items-end">
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={briefHref} size="lg" variant="inverse">
                {primaryCta.label}
                <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={site.phone.whatsapp}
                external
                size="lg"
                variant="inverse-outline"
              >
                <HugeiconsIcon icon={WhatsappIcon} aria-hidden="true" />
                {contactPrompts.whatsapp}
              </ButtonLink>
            </div>
            <a
              href={`tel:${site.phone.tel}`}
              className="inline-flex items-center gap-2 rounded-sm text-sm text-surface-inverse-foreground/75 hover:text-surface-inverse-foreground"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                className="size-4 text-brand-accent"
                aria-hidden="true"
              />
              {contactPrompts.call} {site.phone.display}
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
