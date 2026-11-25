import { Link, NavLink } from "react-router"

import { MobileNav } from "~/components/layout/mobile-nav"
import { ButtonLink } from "~/components/shared/button-link"
import { Logo } from "~/components/shared/logo"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "~/components/ui/navigation-menu"
import { pillars } from "~/content/services"
import { primaryNav, site } from "~/content/site"

const plainLink =
  "inline-flex h-10 items-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-muted aria-[current=page]:text-primary"

/** Logo, desktop navigation with a Services menu, and the main call to action. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 w-full max-w-site items-center justify-between gap-6 px-(--gutter)">
        <Link to="/" aria-label={`${site.name}, home`} className="rounded-md">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              {primaryNav.map((link) =>
                link.href === "/services" ? (
                  <NavigationMenuItem key={link.href}>
                    <NavigationMenuTrigger>Services</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-menu grid-cols-2 gap-1 p-2">
                        {pillars.map((pillar) => (
                          <li key={pillar.slug}>
                            <NavigationMenuLink
                              render={<Link to={`/services/${pillar.slug}`} />}
                              className="flex flex-col items-start gap-1 rounded-md p-3 hover:bg-muted"
                            >
                              <span className="font-medium">
                                {pillar.short}
                              </span>
                              <span className="text-sm text-muted-foreground">
                                {pillar.summary}
                              </span>
                            </NavigationMenuLink>
                          </li>
                        ))}
                        <li className="col-span-2 border-t pt-1">
                          <NavigationMenuLink
                            render={<Link to="/services" />}
                            className="flex rounded-md p-3 text-sm font-medium text-primary hover:bg-muted"
                          >
                            All services
                          </NavigationMenuLink>
                        </li>
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={link.href}>
                    <NavLink to={link.href} className={plainLink}>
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
          </ButtonLink>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
