import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, Call02Icon } from "@hugeicons/core-free-icons"
import { Link, NavLink, useLocation } from "react-router"

import { Container } from "~/components/layout/container"
import { MobileNav } from "~/components/layout/mobile-nav"
import { ButtonLink } from "~/components/shared/button-link"
import { Logo } from "~/components/shared/logo"
import { PillarIcon } from "~/components/shared/pillar-icon"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "~/components/ui/navigation-menu"
import { pillars } from "~/content/services"
import { primaryCta, primaryNav, servicesMenu, site } from "~/content/site"
import { cn } from "~/lib/utils"

// Quiet navy links; the current page gets full ink and a short magenta bar
// under the label.
const navLink = cn(
  "relative inline-flex h-18 items-center px-3.5 text-sm font-medium text-foreground/70 transition-colors duration-150 hover:text-foreground",
  "after:absolute after:inset-x-3.5 after:bottom-5 after:h-0.5 after:bg-brand-accent after:opacity-0",
  "aria-[current=page]:text-foreground aria-[current=page]:after:opacity-100",
  "data-current:text-foreground data-current:after:opacity-100"
)

/**
 * The island header (D34): a white bar with rounded corners, inset from the
 * window edges and aligned to the content container, floating over the photo
 * header and pinned while the page scrolls. Logo, main navigation with the
 * Services menu, phone number and the main action.
 */
export function SiteHeader() {
  const { pathname } = useLocation()

  return (
    // The strip around the island lets clicks through; only the bar catches them.
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-3 lg:pt-4">
      <Container>
        <div className="pointer-events-auto flex h-16 items-center justify-between gap-6 rounded-xl bg-background pr-2 pl-4 shadow-overlay lg:h-18 lg:pr-3 lg:pl-6">
          <Link to="/" className="shrink-0 rounded-md">
            <Logo className="h-8 lg:h-9" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <NavigationMenu align="center" sideOffset={10}>
              <NavigationMenuList>
                {primaryNav.map((link) =>
                  link.href === "/services" ? (
                    <NavigationMenuItem key={link.href}>
                      <NavigationMenuTrigger
                        data-current={
                          pathname.startsWith("/services") ? "" : undefined
                        }
                        className={cn(
                          navLink,
                          "rounded-none bg-transparent hover:bg-transparent focus-visible:ring-0 data-popup-open:bg-transparent data-popup-open:text-foreground data-open:bg-transparent"
                        )}
                      >
                        {link.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="p-0">
                        <div className="w-menu p-2">
                          <ul className="grid grid-cols-2 gap-1">
                            {pillars.map((pillar) => (
                              <li key={pillar.slug}>
                                <NavigationMenuLink
                                  render={
                                    <Link to={`/services/${pillar.slug}`} />
                                  }
                                  className="h-full items-start gap-4 p-4 hover:bg-secondary focus:bg-secondary"
                                >
                                  <span className="grid size-10 shrink-0 place-items-center rounded-md border bg-background text-primary">
                                    <PillarIcon
                                      name={pillar.icon}
                                      className="size-5"
                                    />
                                  </span>
                                  <span className="flex flex-col gap-1">
                                    <span className="font-medium text-foreground">
                                      {pillar.short}
                                    </span>
                                    <span className="leading-snug text-muted-foreground">
                                      {pillar.summary}
                                    </span>
                                  </span>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-1 flex items-center justify-between gap-4 border-t px-4 pt-3 pb-2">
                            <p className="text-sm text-muted-foreground">
                              {servicesMenu.blurb}
                            </p>
                            <NavigationMenuLink
                              render={<Link to="/services" />}
                              className="gap-1.5 p-0 font-medium text-primary hover:bg-transparent hover:underline focus:bg-transparent"
                            >
                              {servicesMenu.allLabel}
                              <HugeiconsIcon
                                icon={ArrowRight02Icon}
                                className="size-4"
                                aria-hidden="true"
                              />
                            </NavigationMenuLink>
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ) : (
                    <NavigationMenuItem key={link.href}>
                      <NavLink to={link.href} className={navLink}>
                        {link.label}
                      </NavLink>
                    </NavigationMenuItem>
                  )
                )}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phone.tel}`}
              className="hidden items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground xl:inline-flex"
            >
              <HugeiconsIcon
                icon={Call02Icon}
                className="size-4"
                aria-hidden="true"
              />
              {site.phone.display}
            </a>
            <ButtonLink
              href={primaryCta.href}
              className="hidden sm:inline-flex"
            >
              {primaryCta.label}
            </ButtonLink>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  )
}
