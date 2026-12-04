import { useEffect } from "react"
import { useLocation } from "react-router"

const SELECTOR = ".reveal, .reveal-2, .reveal-3"

/**
 * Switches on the scroll reveal. Blocks marked `reveal`, `reveal-2` or
 * `reveal-3` rise and fade in the first time they scroll into view; the CSS for
 * that lives in app.css.
 *
 * Until this runs nothing is hidden, so the prerendered page, a visitor without
 * JavaScript and anyone who asks for reduced motion all see every block at
 * once. Blocks already on screen when it runs are left as they are, so there is
 * no flicker on load. Renders nothing.
 */
export function ScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches || !("IntersectionObserver" in window)) return

    const blocks = Array.from(
      document.querySelectorAll<HTMLElement>(SELECTOR)
    ).filter((el) => !el.classList.contains("in-view"))

    // Blocks already on screen stay visible; the rest wait below the fold.
    const waiting = blocks.filter((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.classList.add("in-view")
        return false
      }
      return true
    })

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add("in-view")
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    )
    for (const block of waiting) {
      block.classList.add("reveal-pending")
      observer.observe(block)
    }

    return () => {
      observer.disconnect()
      for (const block of waiting) block.classList.remove("reveal-pending")
    }
  }, [pathname])

  return null
}
