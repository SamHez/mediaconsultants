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

/** The closing call to action shared across the site. */
export function FooterCta({
  id,
  title = closingCta.title,
  lead = closingCta.lead,
  briefHref = primaryCta.href,
}: FooterCtaProps) {
  return (
    <section aria-labelledby={id} className="py-(--section-y-compact)">
      <Container>
        <div
          data-tone="inverse"
          className="closing-cta reveal relative isolate grid items-center gap-7 overflow-hidden rounded-[1rem] px-6 py-10 text-white sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-10 lg:px-16 lg:py-16"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-44 -z-10 size-96 rounded-full border border-white/15 ring-[2.75rem] ring-white/5"
          />
          <div className="flex flex-col gap-4">
            <h2 id={id} className="max-w-heading text-h2">
              {title}
            </h2>
            <p className="max-w-md text-lead text-white/90">{lead}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink
              href={briefHref}
              size="lg"
              variant="inverse"
              className="focus-visible:ring-white focus-visible:ring-offset-transparent"
            >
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
              variant="inverse-outline"
              className="focus-visible:ring-white focus-visible:ring-offset-transparent"
            >
              <HugeiconsIcon icon={WhatsappIcon} aria-hidden="true" />
              {closingCta.secondaryLabel}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
