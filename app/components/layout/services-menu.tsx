import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { useEffect, useId, useRef, useState } from "react"
import { Link } from "react-router"

import { PillarIcon } from "~/components/shared/pillar-icon"
import { pillars } from "~/content/services"
import { servicesMenu } from "~/content/site"
import { cn } from "~/lib/utils"

type ServicesMenuProps = {
  /** Classes for the trigger, so it matches the other main links. */
  triggerClassName: string
  /** True while one of the Services pages is open, to mark the trigger. */
  current: boolean
  /** The page has scrolled, so the header bar is shorter. */
  scrolled: boolean
  /** The current path, so the menu closes when the page changes. */
  pathname: string
}

const CLOSE_DELAY = 140

/**
 * The Services entry in the main navigation: a button that opens a panel with
 * the four practice areas. It opens on hover (with a short grace period so the
 * pointer can cross the gap), on click and on Enter or Space, and closes on
 * Escape, on a click elsewhere, when focus leaves it and when the page changes.
 *
 * It is plain React on purpose. The navigation-menu primitive it replaced added
 * about 80 KB of script to every page for this one dropdown. The panel is
 * always in the HTML, hidden until opened, so its links stay crawlable.
 */
export function ServicesMenu({
  triggerClassName,
  current,
  scrolled,
  pathname,
}: ServicesMenuProps) {
  const [openPath, setOpenPath] = useState<string | null>(null)
  // Open only for the page it was opened on, so navigating closes it.
  const open = openPath === pathname
  const setOpen = (next: boolean) => setOpenPath(next ? pathname : null)

  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const timer = useRef<number | undefined>(undefined)
  // True while the panel is open only because the pointer is over it, so the
  // click that usually follows a hover keeps it open instead of closing it.
  const openedByHover = useRef(false)
  const panelId = useId()

  const cancelClose = () => window.clearTimeout(timer.current)
  const closeSoon = () => {
    cancelClose()
    openedByHover.current = false
    timer.current = window.setTimeout(() => setOpenPath(null), CLOSE_DELAY)
  }

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // A click or tap anywhere outside closes the panel.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpenPath(null)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  return (
    <li>
      <div
        ref={root}
        role="presentation"
        onPointerEnter={(event) => {
          if (event.pointerType !== "mouse") return
          cancelClose()
          if (!open) openedByHover.current = true
          setOpen(true)
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") closeSoon()
        }}
        onBlur={(event) => {
          if (!root.current?.contains(event.relatedTarget as Node | null)) {
            setOpenPath(null)
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false)
            trigger.current?.focus()
          }
        }}
      >
        <button
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          data-current={current ? "" : undefined}
          data-popup-open={open ? "" : undefined}
          onClick={() => {
            if (openedByHover.current) {
              openedByHover.current = false
              return
            }
            setOpen(!open)
          }}
          className={cn(
            triggerClassName,
            "gap-1 data-popup-open:bg-muted data-popup-open:text-foreground"
          )}
        >
          Services
          <HugeiconsIcon
            icon={ArrowDown01Icon}
            className={cn(
              "size-3 transition-transform duration-300",
              open && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>

        {/* The outer box carries the padding that bridges the gap to the header
          bar, so the pointer never leaves the menu on the way down. It is
          centred on the whole navigation, not on the trigger. */}
        <div
          id={panelId}
          inert={!open}
          className={cn(
            "absolute left-1/2 z-50 -translate-x-1/2 transition-[opacity,translate,visibility] duration-200 ease-out",
            scrolled ? "top-full pt-6.5" : "top-full pt-9.5",
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible translate-y-1 opacity-0"
          )}
        >
          <div className="w-menu rounded-xl bg-popover p-2 text-popover-foreground shadow-overlay">
            <ul className="grid grid-cols-2 gap-1">
              {pillars.map((pillar) => (
                <li key={pillar.slug}>
                  <Link
                    to={`/services/${pillar.slug}`}
                    prefetch="intent"
                    className="flex h-full items-start gap-4 rounded-md p-4 transition-colors outline-none hover:bg-secondary focus-visible:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface-accent text-brand-accent">
                      <PillarIcon name={pillar.icon} className="size-5" />
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-medium text-foreground">
                        {pillar.short}
                      </span>
                      <span className="leading-snug text-muted-foreground">
                        {pillar.tagline}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-1 flex items-center justify-between gap-4 border-t px-4 pt-3 pb-2">
              <p className="text-sm text-muted-foreground">
                {servicesMenu.blurb}
              </p>
              <Link
                to="/services"
                prefetch="intent"
                className="inline-flex items-center gap-1.5 rounded-sm font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                {servicesMenu.allLabel}
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
