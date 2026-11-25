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

// A 2px blue line grows under the link on hover and stays on the current page.
const underline =
  "relative inline-flex h-full items-center px-4 text-base font-medium transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200 hover:text-primary hover:after:scale-x-100 aria-[current=page]:text-primary aria-[current=page]:after:scale-x-100"

/** Logo, main navigation with a Services mega-menu, and the main action. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 w-full max-w-site items-stretch justify-between gap-6 px-(--gutter) lg:h-18">
        <Link to="/" className="flex items-center rounded-md">
          <Logo />
        </Link>

        <div className="flex items-stretch gap-4">
          <nav aria-label="Main" className="hidden lg:block">
            <NavigationMenu align="center" className="h-full">
              <NavigationMenuList className="h-full gap-0">
                {primaryNav.map((link) =>
                  link.href === "/services" ? (
                    <NavigationMenuItem key={link.href} className="h-full">
                      <NavigationMenuTrigger
                        className={`${underline} rounded-none bg-transparent hover:bg-transparent data-popup-open:bg-transparent data-popup-open:text-primary data-popup-open:after:scale-x-100 data-open:bg-transparent data-open:text-primary data-open:after:scale-x-100`}
                      >
                        Services
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="p-0">
                        <div className="grid w-menu grid-cols-12">
                          <div className="col-span-4 flex flex-col justify-between gap-8 bg-surface-tint p-6">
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
                                  <span className="grid size-10 shrink-0 place-items-center rounded-md bg-surface-tint text-primary">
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
                    <NavigationMenuItem key={link.href} className="h-full">
                      <NavLink to={link.href} className={underline}>
                        {link.label}
                      </NavLink>
                    </NavigationMenuItem>
                  )
                )}
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href="/contact" className="hidden sm:inline-flex">
              Request a consultation
              <RiArrowRightLine aria-hidden="true" />
            </ButtonLink>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  )
}
