import { RiArrowRightLine, RiPhoneLine } from "@remixicon/react"
import { useState } from "react"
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
import { useScrolled } from "~/lib/use-scrolled"
import { cn } from "~/lib/utils"

// White over the photo, navy once the bar is solid. The current page gets a
// magenta underline on the header's bottom edge.
const navLink = cn(
  "relative inline-flex h-16 items-center px-3 text-sm font-medium transition-colors duration-150 lg:h-18",
  "text-surface-inverse-foreground/85 hover:text-surface-inverse-foreground",
  "group-data-solid/header:text-foreground/75 group-data-solid/header:hover:text-foreground",
  "after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-brand-accent after:opacity-0",
  "aria-[current=page]:text-surface-inverse-foreground aria-[current=page]:after:opacity-100",
  "group-data-solid/header:aria-[current=page]:text-foreground",
  "data-current:text-surface-inverse-foreground data-current:after:opacity-100",
  "group-data-solid/header:data-current:text-foreground"
)

type SiteHeaderProps = {
  /** Solid from the top, for pages that don't open on a photo. */
  solid?: boolean
}

/**
 * One fixed bar. Transparent with white text over the photo header that opens
 * each page; solid white with navy text once the page scrolls, while the
 * Services menu is open, or from the top when `solid` is set (D30).
 */
export function SiteHeader({ solid: forceSolid = false }: SiteHeaderProps) {
  const scrolled = useScrolled()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const solid = forceSolid || scrolled || menuOpen

  return (
    <header
      data-solid={solid ? "" : undefined}
      // Over the photo the focus ring must be white (see app.css).
      data-tone={solid ? undefined : "inverse"}
      className="group/header fixed inset-x-0 top-0 z-40 border-b border-surface-inverse-foreground/15 transition-colors duration-150 data-solid:border-border data-solid:bg-background"
    >
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-18">
        <Link to="/" className="shrink-0 rounded-md">
          <Logo
            tone="inverse"
            className="h-8 group-data-solid/header:hidden lg:h-9"
          />
          <Logo className="hidden h-8 group-data-solid/header:block lg:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <NavigationMenu
            align="center"
            sideOffset={1}
            onValueChange={(value) => setMenuOpen(value != null)}
          >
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
                        "rounded-none bg-transparent hover:bg-transparent focus-visible:ring-0 data-popup-open:bg-transparent data-open:bg-transparent"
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
                            <RiArrowRightLine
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
            className={cn(navLink, "hidden h-auto gap-2 py-2 xl:inline-flex")}
          >
            <RiPhoneLine className="size-4" aria-hidden="true" />
            {site.phone.display}
          </a>
          <ButtonLink
            href={primaryCta.href}
            variant={solid ? "default" : "inverse"}
            className="hidden sm:inline-flex"
          >
            {primaryCta.label}
          </ButtonLink>
          <MobileNav inverse={!solid} />
        </div>
      </Container>
    </header>
  )
}
