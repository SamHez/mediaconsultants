import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, WhatsappIcon } from "@hugeicons/core-free-icons"

import { Container } from "~/components/layout/container"
import { ButtonLink } from "~/components/shared/button-link"
import { closingCta, primaryCta, site } from "~/content/site"

type FooterCtaProps = {
  id: string
  /** Defaults to the closing banner heading. Pass one only for a more specific title. */
  title?: string
  /** Defaults to the closing banner line. */
  lead?: string
  /** Where the main button goes, e.g. the contact form with a service chosen. */
  briefHref?: string
}

/**
 * The closing call to action: a rounded peach panel inside the content width,
 * just above the navy footer, so the page doesn't end on two navy blocks.
 * Heading and a line on the left; the navy main button and WhatsApp on the
 * right.
 * Every page ends with it except Contact.
 */
export function FooterCta({
  id,
  title = closingCta.title,
  lead = closingCta.lead,
  briefHref = primaryCta.href,
}: FooterCtaProps) {
  return (
    <section aria-labelledby={id} className="py-(--section-y-compact)">
      <Container>
        <div className="grid reveal gap-10 rounded-xl bg-surface-accent px-6 py-12 text-foreground sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-x-12 lg:px-16 lg:py-16">
          <div className="flex flex-col gap-4 lg:col-span-6">
            <h2 id={id} className="max-w-heading text-h2">
              {title}
            </h2>
            <p className="max-w-md text-muted-foreground">{lead}</p>
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-6 lg:items-end">
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ButtonLink href={briefHref} size="lg">
                {closingCta.primaryLabel}
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  data-icon="inline-end"
                  aria-hidden="true"
                />
              </ButtonLink>
              <ButtonLink
                href={site.phone.whatsapp}
                external
                size="lg"
                variant="outline"
              >
                <HugeiconsIcon
                  icon={WhatsappIcon}
                  className="text-whatsapp"
                  aria-hidden="true"
                />
                {closingCta.secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
