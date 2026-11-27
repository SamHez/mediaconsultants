import { RiArrowRightLine } from "@remixicon/react"
import { Link, NavLink } from "react-router"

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
import { primaryNav } from "~/content/site"

// Links sit inside the island as soft pills: a muted fill on hover, a tinted
// fill on the current page.
const navLink =
  "inline-flex h-10 items-center rounded-full px-4 text-base text-foreground transition-colors hover:bg-muted aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-foreground"

/**
 * Floating "island" header: a rounded, translucent bar inset from the window
 * edges that stays pinned while the page scrolls under it. Logo, main
 * navigation with a Services mega-menu, and the main action.
 */
export function SiteHeader() {
  return (
    // The strip around the island is transparent and lets clicks through to
    // the page; only the island itself catches them.
    <header className="pointer-events-none sticky top-0 z-40 px-(--gutter) pt-3">
      <div className="pointer-events-auto mx-auto flex h-14 w-full max-w-site items-center justify-between gap-4 rounded-full border bg-background/85 pr-2.5 pl-5 shadow-overlay backdrop-blur-md">
        <Link to="/" className="flex items-center rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          {/* 20px clears the island's lower edge and leaves an 8px gap. */}
          <NavigationMenu align="center" sideOffset={20}>
            <NavigationMenuList className="gap-1">
              {primaryNav.map((link) =>
                link.href === "/services" ? (
                  <NavigationMenuItem key={link.href}>
                    <NavigationMenuTrigger
                      className={`${navLink} bg-transparent data-popup-open:bg-muted data-open:bg-muted`}
                    >
                      Services
                    </NavigationMenuTrigger>
                    <NavigationMenuContent className="p-0">
                      <div className="grid w-menu grid-cols-12">
                        <div className="col-span-4 flex flex-col justify-between gap-8 bg-surface-subtle p-6">
                          <div className="flex flex-col gap-3">
                            <p className="text-label font-medium text-primary uppercase">
                              Services
                            </p>
                            <p className="text-h3">
                              Four practice areas, one accountable team.
                            </p>
                          </div>
                          <NavigationMenuLink
                            render={<Link to="/services" />}
                            className="w-fit gap-1.5 p-0 font-medium text-primary hover:bg-transparent hover:underline"
                          >
                            All services
                            <RiArrowRightLine
                              className="size-4"
                              aria-hidden="true"
                            />
                          </NavigationMenuLink>
                        </div>
                        <ul className="col-span-8 grid grid-cols-2 gap-x-2 gap-y-1 p-3">
                          {pillars.map((pillar) => (
                            <li key={pillar.slug}>
                              <NavigationMenuLink
                                render={
                                  <Link to={`/services/${pillar.slug}`} />
                                }
                                className="h-full items-start gap-3 p-3"
                              >
                                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-surface-subtle text-primary">
                                  <PillarIcon
                                    name={pillar.icon}
                                    className="size-5"
                                  />
                                </span>
                                <span className="flex flex-col gap-1">
                                  <span className="text-base font-medium">
                                    {pillar.short}
                                  </span>
                                  <span className="text-sm leading-snug text-muted-foreground">
                                    {pillar.summary}
                                  </span>
                                </span>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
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

        <div className="flex items-center gap-1">
          <ButtonLink
            href="/contact"
            shape="pill"
            className="hidden sm:inline-flex"
          >
            Request a consultation
            <RiArrowRightLine aria-hidden="true" />
          </ButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
