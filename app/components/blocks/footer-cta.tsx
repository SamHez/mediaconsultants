import {
  RiArrowRightUpLine,
  RiMailSendLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "@remixicon/react"
import { Link } from "react-router"

import { Container } from "~/components/layout/container"
import { contactPrompts, primaryCta, site } from "~/content/site"

type FooterCtaProps = {
  id: string
  title: string
  lead?: string
  /** Where "Send a brief" goes, e.g. the contact form with a service chosen. */
  briefHref?: string
}

const tileClass =
  "group/tile relative flex h-full items-center gap-4 rounded-lg border border-surface-inverse-foreground/15 p-4 pr-12 transition-colors duration-150 hover:border-surface-inverse-foreground/35 hover:bg-surface-inverse-foreground/5 sm:flex-col sm:items-start sm:justify-between sm:gap-8 sm:p-5 sm:pr-12"

function TileBody({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <>
      <span className="text-brand-accent [&_svg]:size-6" aria-hidden="true">
        {icon}
      </span>
      <RiArrowRightUpLine
        className="absolute top-1/2 right-4 size-5 -translate-y-1/2 text-surface-inverse-foreground/50 transition-colors group-hover/tile:text-surface-inverse-foreground sm:top-5 sm:right-5 sm:translate-y-0"
        aria-hidden="true"
      />
      <span className="flex flex-col gap-1">
        <span className="text-sm text-surface-inverse-foreground/70">
          {label}
        </span>
        <span className="font-medium">{value}</span>
      </span>
    </>
  )
}

/**
 * The closing contact block on raised navy, sitting directly on the footer.
 * Three ways to start: send a brief, call, or WhatsApp. Every page ends with
 * it except Contact.
 */
export function FooterCta({
  id,
  title,
  lead,
  briefHref = primaryCta.href,
}: FooterCtaProps) {
  return (
    <section
      aria-labelledby={id}
      data-tone="inverse"
      className="group/section bg-surface-inverse-raised text-surface-inverse-foreground"
    >
      <Container className="grid gap-10 py-(--section-y-compact) lg:grid-cols-12 lg:items-center lg:gap-x-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <h2 id={id} className="max-w-heading text-h2">
            {title}
          </h2>
          {lead ? (
            <p className="max-w-md text-surface-inverse-foreground/75">
              {lead}
            </p>
          ) : null}
        </div>
        <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
          <li>
            <Link to={briefHref} className={tileClass}>
              <TileBody
                icon={<RiMailSendLine />}
                label={contactPrompts.brief}
                value={primaryCta.label}
              />
            </Link>
          </li>
          <li>
            <a href={`tel:${site.phone.tel}`} className={tileClass}>
              <TileBody
                icon={<RiPhoneLine />}
                label={contactPrompts.call}
                value={site.phone.display}
              />
            </a>
          </li>
          <li>
            <a
              href={site.phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={tileClass}
            >
              <TileBody
                icon={<RiWhatsappLine />}
                label={contactPrompts.whatsapp}
                value={contactPrompts.whatsappValue}
              />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </Container>
    </section>
  )
}
