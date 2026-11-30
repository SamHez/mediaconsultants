import { useEffect, useState } from "react"
import { useNavigation } from "react-router"

import { cn } from "~/lib/utils"

type Phase = "idle" | "loading" | "finishing"

/** Navigations shorter than this show nothing, so quick page changes stay quiet. */
const SHOW_AFTER = 150

/**
 * A thin orange line along the top of the window while the next page loads.
 *
 * Links prefetch a page as soon as a visitor points at them, so on a good
 * connection a page opens at once and this never appears. On a slow one it
 * shows that the click registered: the line creeps across, then completes and
 * fades when the page arrives. Decorative, so it is hidden from screen readers.
 */
export function NavigationProgress() {
  const busy = useNavigation().state !== "idle"
  const [phase, setPhase] = useState<Phase>("idle")
  const [wasBusy, setWasBusy] = useState(false)

  // The navigation just ended while the line was showing: complete it.
  if (busy !== wasBusy) {
    setWasBusy(busy)
    if (!busy && phase === "loading") setPhase("finishing")
  }

  // Start the line only if the navigation takes a moment.
  useEffect(() => {
    if (!busy) return
    const id = window.setTimeout(() => setPhase("loading"), SHOW_AFTER)
    return () => window.clearTimeout(id)
  }, [busy])

  // Remove the line once it has finished fading.
  useEffect(() => {
    if (phase !== "finishing") return
    const id = window.setTimeout(() => setPhase("idle"), 400)
    return () => window.clearTimeout(id)
  }, [phase])

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-50 h-0.5 bg-brand-accent",
        phase === "idle" && "w-0 opacity-0",
        phase === "loading" &&
          "w-4/5 opacity-100 transition-[width] duration-5000 ease-out",
        phase === "finishing" &&
          "w-full opacity-0 transition-[width,opacity] duration-300 ease-out"
      )}
    />
  )
}
