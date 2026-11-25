import { Link } from "react-router"

import { Container } from "~/components/layout/container"
import { Logo } from "~/components/shared/logo"
import { pillars } from "~/content/services"
import { footerCompanyLinks, site } from "~/content/site"

const linkClass =
  "rounded-sm text-surface-inverse-foreground/80 underline-offset-4 hover:text-surface-inverse-foreground hover:underline"

/** Link columns, contact details and the registration line. */
export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-surface-inverse text-surface-inverse-foreground">
      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Link
            to="/"
            aria-label={`${site.name}, home`}
            className="w-fit rounded-md"
          >
            <Logo tone="inverse" />
          </Link>
          <p className="text-lg font-medium">{site.tagline}</p>
          <p className="max-w-xs text-sm text-surface-inverse-foreground/80">
            {site.description}
          </p>
        </div>

        <nav aria-label="Company" className="lg:col-span-2 lg:col-start-6">
          <h2 className="mb-4 text-label font-medium text-surface-inverse-foreground/70 uppercase">
            Company
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm">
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
          <h2 className="mb-4 text-label font-medium text-surface-inverse-foreground/70 uppercase">
            Services
          </h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {pillars.map((pillar) => (
              <li key={pillar.slug}>
                <Link to={`/services/${pillar.slug}`} className={linkClass}>
                  {pillar.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="mb-4 text-label font-medium text-surface-inverse-foreground/70 uppercase">
            Contact
          </h2>
          <address className="flex flex-col gap-2.5 text-sm not-italic">
            <span>{site.address.full}</span>
            <a href={`tel:${site.phone.tel}`} className={linkClass}>
              {site.phone.display}
            </a>
            <a href={`mailto:${site.email}`} className={linkClass}>
              {site.email}
            </a>
            <span className="text-surface-inverse-foreground/80">
              {site.hours[0].days}, {site.hours[0].time}
            </span>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/15">
        <Container className="flex flex-col gap-2 py-6 text-sm text-surface-inverse-foreground/75 sm:flex-row sm:justify-between">
          <p>
            © {year} {site.name}
          </p>
          <p>
            Reg. No. {site.registration.companyNumber} · TIN{" "}
            {site.registration.tin}
          </p>
        </Container>
      </div>
    </footer>
  )
}
