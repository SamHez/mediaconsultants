import { useEffect } from "react"
import { useLocation } from "react-router"

const SELECTOR = ".reveal, .reveal-2, .reveal-3, .reveal-draw"

/** Plays each entrance once as it reaches the viewport. Content is visible by default. */
export function ScrollReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduced.matches || !("IntersectionObserver" in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue
          target.classList.add("in-view")
          observer.unobserve(target)
        }
      },
      // Let the block enter the viewport before starting its animation.
      { rootMargin: "0px 0px -24px 0px" }
    )

    for (const block of document.querySelectorAll(SELECTOR)) {
      if (!block.classList.contains("in-view")) observer.observe(block)
    }

    return () => observer.disconnect()
  }, [pathname])

  return null
}
