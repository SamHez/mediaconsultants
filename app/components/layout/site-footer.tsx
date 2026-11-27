import {
  RiMailLine,
  RiMapPinLine,
  RiPhoneLine,
  RiTimeLine,
} from "@remixicon/react"
import { Link } from "react-router"

import { Container } from "~/components/layout/container"
import { Logo } from "~/components/shared/logo"
import { pillars } from "~/content/services"
import { footerCompanyLinks, site } from "~/content/site"

const linkClass =
  "rounded-sm text-surface-inverse-foreground/75 transition-colors hover:text-surface-inverse-foreground"

const headingClass = "mb-5 text-sm font-medium"

/** Brand, link columns, contact details with icons, and the legal line. */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer
      data-tone="inverse"
      className="bg-surface-inverse text-surface-inverse-foreground"
    >
      <Container className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="col-span-2 flex flex-col gap-5 lg:col-span-4">
          <Link to="/" className="w-fit rounded-md">
            <Logo tone="inverse" className="h-9" />
          </Link>
          <p className="max-w-xs text-sm text-surface-inverse-foreground/75">
            {site.description}
          </p>
          <p className="font-heading text-h3">{site.tagline}</p>
        </div>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className={headingClass}>Company</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {footerCompanyLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <h2 className={headingClass}>Services</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {pillars.map((pillar) => (
              <li key={pillar.slug}>
                <Link to={`/services/${pillar.slug}`} className={linkClass}>
                  {pillar.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 lg:col-span-3">
          <h2 className={headingClass}>Contact</h2>
          <address className="flex flex-col gap-3.5 text-sm not-italic">
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkClass} flex gap-3`}
            >
              <RiMapPinLine
                className="mt-0.5 size-4 shrink-0 text-brand-accent"
                aria-hidden="true"
              />
              <span>
                {site.address.full}
                <span className="sr-only"> (opens Google Maps)</span>
              </span>
            </a>
            <a
              href={`tel:${site.phone.tel}`}
              className={`${linkClass} flex items-center gap-3`}
            >
              <RiPhoneLine
                className="size-4 shrink-0 text-brand-accent"
                aria-hidden="true"
              />
              {site.phone.display}
            </a>
            <a
              href={`mailto:${site.email}`}
              className={`${linkClass} flex items-center gap-3 break-all`}
            >
              <RiMailLine
                className="size-4 shrink-0 text-brand-accent"
                aria-hidden="true"
              />
              {site.email}
            </a>
            <span className="flex gap-3 text-surface-inverse-foreground/75">
              <RiTimeLine
                className="mt-0.5 size-4 shrink-0 text-brand-accent"
                aria-hidden="true"
              />
              {site.hours[0].days}, {site.hours[0].time}
            </span>
          </address>
        </div>
      </Container>

      <div className="border-t border-surface-inverse-foreground/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-surface-inverse-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name} · Reg. No. {site.registration.companyNumber} ·
            TIN {site.registration.tin}
          </p>
          <Link to="/privacy" className={linkClass}>
            Privacy policy
          </Link>
        </Container>
      </div>
    </footer>
  )
}
