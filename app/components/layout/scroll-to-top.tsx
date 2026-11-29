import { ArrowUp02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useEffect, useState } from "react"

import { cn } from "~/lib/utils"

/** How far down the page, in pixels, before the button appears. */
const SHOW_AFTER = 600

/**
 * A round "back to top" button, fixed to the bottom-right corner. It stays out
 * of the way until the page has scrolled past the first screen. Under reduced
 * motion it jumps instead of gliding. While hidden it is removed from the tab
 * order and from screen readers.
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  function scrollToTop() {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? 0 : -1}
      data-tone="inverse"
      className={cn(
        "fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full border border-brand-accent/60 bg-surface-inverse text-brand-accent shadow-overlay transition-[opacity,translate,background-color] duration-300 ease-out hover:bg-surface-inverse-raised lg:right-8 lg:bottom-8",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <HugeiconsIcon
        icon={ArrowUp02Icon}
        className="size-5"
        aria-hidden="true"
      />
    </button>
  )
}
