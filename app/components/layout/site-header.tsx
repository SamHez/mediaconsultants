import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import type { NavigationMenu as NavigationMenuPrimitive } from "@base-ui/react/navigation-menu"
import { useEffect, useRef, useState } from "react"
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
import { primaryCta, primaryNav, servicesMenu } from "~/content/site"
import { cn } from "~/lib/utils"

// 15px navy links at 85% ink that fill with a soft background on hover; the
// current page gets full ink and a short orange bar under the label.
const navLink = cn(
  "relative inline-flex h-11 items-center rounded-md px-4 text-base font-medium text-foreground/85 transition-colors duration-150 outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
  "after:absolute after:inset-x-4 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-brand-accent after:opacity-0",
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
  const menuActions = useRef<NavigationMenuPrimitive.Root.Actions>(null)

  // Whatever way a visitor reaches another page, an open Services menu closes.
  useEffect(() => {
    menuActions.current?.close()
  }, [pathname])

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
            "pointer-events-auto flex items-center justify-between gap-6 rounded-xl bg-background pr-3 pl-5 shadow-overlay transition-[height,padding] duration-300 ease-out",
            scrolled ? "h-16 lg:h-18 lg:pr-3 lg:pl-6" : "h-18 lg:h-22 lg:px-10"
          )}
        >
          <Link to="/" className="shrink-0 rounded-md">
            <Logo
              className={cn(
                "transition-[height] duration-300 ease-out",
                scrolled ? "h-6 lg:h-7" : "h-7 lg:h-8"
              )}
            />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <NavigationMenu
              align="center"
              sideOffset={scrolled ? 26 : 38}
              actionsRef={menuActions}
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
                          "data-popup-open:bg-muted data-popup-open:text-foreground"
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
                                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-accent text-brand-accent">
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
                      {/* A menu link, so pointing at it closes an open Services menu. */}
                      <NavigationMenuLink
                        render={<NavLink to={link.href} />}
                        className={navLink}
                      >
                        {link.label}
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  )
                )}
              </NavigationMenuList>
            </NavigationMenu>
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
