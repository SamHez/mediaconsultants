import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { useEffect, useId, useRef, useState } from "react"
import { Link, NavLink } from "react-router"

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

/** The Services link opens the index. Hover or the adjacent toggle shows its practice areas. */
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
  const panelId = useId()

  const cancelClose = () => window.clearTimeout(timer.current)
  const closeSoon = () => {
    cancelClose()
    timer.current = window.setTimeout(() => {
      if (!document.getElementById(panelId)?.contains(document.activeElement)) {
        setOpenPath(null)
      }
    }, CLOSE_DELAY)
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
        <div className="flex items-center">
          <NavLink
            to="/services"
            end
            data-current={current ? "" : undefined}
            onClick={() => {
              cancelClose()
              setOpen(false)
            }}
            className={cn(
              triggerClassName,
              "pr-1.5 after:right-1.5 xl:pr-1.5 xl:after:right-1.5"
            )}
          >
            Services
          </NavLink>
          <button
            ref={trigger}
            type="button"
            aria-label="Services submenu"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => {
              cancelClose()
              setOpen(!open)
            }}
            className="grid h-11 w-7 shrink-0 place-items-center rounded-md text-foreground/85 transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon
              icon={ArrowDown01Icon}
              className={cn(
                "size-3 transition-transform duration-300",
                open && "rotate-180"
              )}
              aria-hidden="true"
            />
          </button>
        </div>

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
