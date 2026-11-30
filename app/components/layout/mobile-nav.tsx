import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowRight02Icon,
  Call02Icon,
  Cancel01Icon,
  Menu01Icon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { useEffect, useId, useRef, useState } from "react"
import { Link, NavLink, useLocation } from "react-router"

import { Button } from "~/components/ui/button"
import { ButtonLink } from "~/components/shared/button-link"
import { Logo } from "~/components/shared/logo"
import { pillars } from "~/content/services"
import { primaryCta, primaryNav, site } from "~/content/site"

const linkClass =
  "flex min-h-11 items-center rounded-md px-3 font-medium hover:bg-muted aria-[current=page]:bg-secondary"

/**
 * Side panel navigation for phones and tablets, built on the native `<dialog>`
 * element: the browser traps focus inside it, closes it on Escape and makes the
 * page behind it inert, so no script library is needed. A tap on the dimmed
 * area, on a link or on the close button also closes it.
 */
export function MobileNav() {
  const { pathname } = useLocation()
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  const titleId = useId()

  // Whatever way a visitor reaches another page, the panel closes.
  useEffect(() => {
    dialog.current?.close()
  }, [pathname])

  // A tap on the dimmed area lands on the dialog element itself, not on the
  // panel's content. Added here, not in the markup, because the dialog already
  // has its own keyboard handling (Escape) and this is only a pointer shortcut.
  useEffect(() => {
    const element = dialog.current
    if (!element) return
    const onClick = (event: MouseEvent) => {
      if (event.target === element) element.close()
    }
    element.addEventListener("click", onClick)
    return () => element.removeEventListener("click", onClick)
  }, [])

  // Keep the page behind from scrolling while the panel is open.
  useEffect(() => {
    document.documentElement.classList.toggle("overflow-hidden", open)
    return () => document.documentElement.classList.remove("overflow-hidden")
  }, [open])

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal()
          setOpen(true)
        }}
      >
        <HugeiconsIcon
          icon={Menu01Icon}
          className="size-6"
          aria-hidden="true"
        />
      </Button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        className="fixed inset-y-0 right-0 left-auto m-0 hidden h-dvh max-h-none w-full max-w-sm flex-col gap-0 bg-popover p-0 text-popover-foreground shadow-overlay backdrop:bg-foreground/10 backdrop:backdrop-blur-xs open:flex open:animate-in open:duration-200 open:slide-in-from-right-10 open:fade-in lg:hidden lg:open:hidden"
      >
        <h2 id={titleId} className="sr-only">
          Menu
        </h2>
        <div className="flex items-center justify-between border-b px-(--gutter) py-3">
          <Link prefetch="intent" to="/" aria-label={site.name}>
            <Logo className="h-8" />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close menu"
            onClick={() => dialog.current?.close()}
          >
            <HugeiconsIcon
              icon={Cancel01Icon}
              className="size-6"
              aria-hidden="true"
            />
          </Button>
        </div>

        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4"
        >
          {primaryNav.map((link) => (
            <div key={link.href} className="flex flex-col">
              <NavLink
                prefetch="intent"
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
                        prefetch="intent"
                        to={`/services/${pillar.slug}`}
                        className="flex min-h-11 items-center px-4 text-muted-foreground hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground"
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
          <ButtonLink href={primaryCta.href} size="lg" variant="cta">
            {primaryCta.label}
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              data-icon="inline-end"
              aria-hidden="true"
            />
          </ButtonLink>
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink href={`tel:${site.phone.tel}`} variant="outline">
              <HugeiconsIcon icon={Call02Icon} aria-hidden="true" />
              Call
            </ButtonLink>
            <ButtonLink href={site.phone.whatsapp} external variant="outline">
              <HugeiconsIcon
                icon={WhatsappIcon}
                className="text-whatsapp"
                aria-hidden="true"
              />
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </>
  )
}
