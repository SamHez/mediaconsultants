import { HugeiconsIcon } from "@hugeicons/react"
import {
  Call02Icon,
  Clock01Icon,
  Location01Icon,
  Mail01Icon,
} from "@hugeicons/core-free-icons"
import { Link } from "react-router"

import { Container } from "~/components/layout/container"
import { Logo } from "~/components/shared/logo"
import { pillars } from "~/content/services"
import { footerCompanyLinks, site } from "~/content/site"

const linkClass =
  "rounded-sm text-surface-inverse-foreground/70 transition-colors hover:text-surface-inverse-foreground"

const headingClass = "mb-6 text-base font-medium"

const iconClass = "mt-0.5 size-5 shrink-0 text-brand-accent"

/**
 * Navy footer, laid out after the reference: brand and a line about the firm,
 * two link columns, contact details with icons, and a legal row. No rules or
 * borders; space does the separating. (Back to top is the floating
 * `ScrollToTop` button.)
 */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer
      data-tone="inverse"
      className="group/section bg-surface-inverse text-surface-inverse-foreground"
    >
      <Container className="grid grid-cols-2 gap-x-8 gap-y-12 pt-16 pb-12 lg:grid-cols-12 lg:pt-20">
        <div className="col-span-2 flex flex-col gap-6 lg:col-span-4">
          <div className="flex flex-col gap-3">
            <Link to="/" className="w-fit rounded-md">
              <Logo loading="lazy" className="h-18" />
            </Link>
            <p className="text-sm font-medium tracking-wide text-surface-inverse-foreground">
              {site.tagline}
            </p>
          </div>
          <p className="max-w-xs leading-relaxed text-surface-inverse-foreground/70">
            {site.taglineSupport}
          </p>
        </div>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className={headingClass}>Company</h2>
          <ul className="flex flex-col gap-3.5 text-sm">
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
          <ul className="flex flex-col gap-3.5 text-sm">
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
          <address className="flex flex-col gap-5 not-italic">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-4 rounded-sm break-all"
            >
              <HugeiconsIcon
                icon={Mail01Icon}
                className="size-5 shrink-0 text-brand-accent"
                aria-hidden="true"
              />
              {site.email}
            </a>
            <a
              href={`tel:${site.phone.tel}`}
              className="flex items-center gap-4 rounded-sm"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                className="size-5 shrink-0 text-brand-accent"
                aria-hidden="true"
              />
              {site.phone.display}
            </a>
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 rounded-sm"
            >
              <HugeiconsIcon
                icon={Location01Icon}
                className={iconClass}
                aria-hidden="true"
              />
              <span className="flex flex-col gap-1">
                <span className="font-medium">
                  {site.address.city}, {site.address.country}
                </span>
                <span className="text-sm text-surface-inverse-foreground/70">
                  {site.address.street}
                </span>
                <span className="sr-only"> (opens Google Maps)</span>
              </span>
            </a>
            <p className="flex gap-4 text-sm text-surface-inverse-foreground/70">
              <HugeiconsIcon
                icon={Clock01Icon}
                className={iconClass}
                aria-hidden="true"
              />
              {site.hours[0].days}, {site.hours[0].time}
            </p>
          </address>
        </div>
      </Container>

      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pb-8 text-sm text-surface-inverse-foreground/70">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <Link to="/privacy" className={linkClass}>
            Privacy policy
          </Link>
        </div>
        <p>
          Powered by{" "}
          <a
            href="https://swavemedia.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm font-medium text-surface-inverse-foreground underline decoration-brand-accent/60 underline-offset-4 hover:text-brand-accent"
          >
            Swave Media
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </Container>
    </footer>
  )
}
