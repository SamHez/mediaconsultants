import {
  RiCloseLine,
  RiMenuLine,
  RiPhoneLine,
  RiWhatsappLine,
} from "@remixicon/react"
import { useState } from "react"
import { Link, NavLink, useLocation } from "react-router"

import { Button } from "~/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet"
import { ButtonLink } from "~/components/shared/button-link"
import { Logo } from "~/components/shared/logo"
import { pillars } from "~/content/services"
import { primaryNav, site } from "~/content/site"

const linkClass =
  "flex min-h-11 items-center rounded-md px-3 text-base font-medium hover:bg-muted aria-[current=page]:text-primary"

/** Full-screen-height side panel navigation for phones and tablets. */
export function MobileNav() {
  const { pathname } = useLocation()
  // The panel is open only for the page it was opened on, so navigating
  // closes it without an effect.
  const [openPath, setOpenPath] = useState<string | null>(null)
  const open = openPath === pathname
  const setOpen = (next: boolean) => setOpenPath(next ? pathname : null)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            shape="pill"
            className="lg:hidden"
          />
        }
        aria-label="Open menu"
      >
        <RiMenuLine className="size-6" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full max-w-sm gap-0 p-0"
      >
        <div className="flex items-center justify-between border-b px-(--gutter) py-3">
          <Link to="/">
            <Logo />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <RiCloseLine className="size-6" aria-hidden="true" />
          </Button>
        </div>
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">
          Site navigation and contact options
        </SheetDescription>

        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
        >
          {primaryNav.map((link) => (
            <div key={link.href} className="flex flex-col">
              <NavLink
                to={link.href}
                end={link.href === "/services"}
                className={linkClass}
              >
                {link.label}
              </NavLink>
              {link.href === "/services" ? (
                <ul className="mb-1 ml-6 flex flex-col border-l">
                  {pillars.map((pillar) => (
                    <li key={pillar.slug}>
                      <NavLink
                        to={`/services/${pillar.slug}`}
                        className="flex min-h-11 items-center px-4 text-base text-muted-foreground hover:text-foreground aria-[current=page]:text-primary"
                      >
                        {pillar.short}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-3 border-t px-(--gutter) py-5">
          <ButtonLink href="/contact" size="lg">
            Request a consultation
          </ButtonLink>
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink href={`tel:${site.phone.tel}`} variant="outline">
              <RiPhoneLine aria-hidden="true" />
              Call
            </ButtonLink>
            <ButtonLink href={site.phone.whatsapp} external variant="outline">
              <RiWhatsappLine aria-hidden="true" />
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
