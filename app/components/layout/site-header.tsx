import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router"

import { Container } from "~/components/layout/container"
import { MobileNav } from "~/components/layout/mobile-nav"
import { ServicesMenu } from "~/components/layout/services-menu"
import { ButtonLink } from "~/components/shared/button-link"
import { Logo } from "~/components/shared/logo"
import { primaryCta, primaryNav } from "~/content/site"
import { cn } from "~/lib/utils"

// Header links at 85% ink that fill with a soft background on hover; the
// current page gets full ink and a short pink bar under the label.
const navLink = cn(
  "relative inline-flex h-11 items-center rounded-md px-3 text-base font-medium text-foreground/85 transition-colors duration-150 outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring xl:px-4",
  "after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-brand-accent after:opacity-0 xl:after:inset-x-4",
  "aria-[current=page]:text-foreground aria-[current=page]:after:opacity-100",
  "data-current:text-foreground data-current:after:opacity-100"
)

/** True once the page has scrolled a little from the top. */
function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [threshold])

  return scrolled
}

/**
 * The island header (D34): a white bar with rounded corners, inset from the
 * window edges and aligned to the content container, floating over the photo
 * header and pinned while the page scrolls. Logo, main navigation with the
 * Services menu and the main action.
 */
export function SiteHeader() {
  const { pathname } = useLocation()
  const scrolled = useScrolled()

  return (
    // The strip around the island lets clicks through; only the bar catches them.
    // At the top of the page the bar sits lower and larger; once the page
    // scrolls it settles to its compact size and position.
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-40 transition-[padding] duration-300 ease-out",
        scrolled ? "pt-3 lg:pt-4" : "pt-5 lg:pt-8"
      )}
    >
      <Container>
        <div
          className={cn(
            "pointer-events-auto flex items-center justify-between gap-3 rounded-xl bg-background pr-3 pl-5 shadow-overlay transition-[height,padding] duration-300 ease-out xl:gap-6",
            scrolled
              ? "h-16 lg:h-18 lg:pr-3 lg:pl-6"
              : "h-18 lg:h-22 lg:px-6 xl:px-10"
          )}
        >
          <Link to="/" className="shrink-0 rounded-md">
            <Logo
              className={cn(
                "transition-[height] duration-300 ease-out",
                scrolled ? "h-12 lg:h-13" : "h-14 lg:h-17"
              )}
            />
          </Link>

          <nav aria-label="Main" className="relative hidden lg:block">
            <ul className="flex items-center">
              {primaryNav.map((link) =>
                link.href === "/services" ? (
                  <ServicesMenu
                    key={link.href}
                    triggerClassName={navLink}
                    current={pathname.startsWith("/services")}
                    scrolled={scrolled}
                    pathname={pathname}
                  />
                ) : (
                  <li key={link.href}>
                    <NavLink
                      to={link.href}
                      end={link.href === "/"}
                      className={navLink}
                    >
                      {link.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink
              href={primaryCta.href}
              variant="cta"
              size="lg"
              className="hidden sm:inline-flex"
            >
              {primaryCta.label}
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                data-icon="inline-end"
                aria-hidden="true"
              />
            </ButtonLink>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  )
}
