import { useEffect, useState } from "react"

import { cn } from "~/lib/utils"

type RotatingTextProps = {
  /** The phrases to cycle through. The first is the one read and indexed. */
  items: readonly string[]
  /** How long each phrase stays on screen, in milliseconds. */
  interval?: number
  className?: string
}

/**
 * Cycles through short phrases in one spot, each sliding up into view.
 *
 * Every phrase sits in the same grid cell, so the space is sized to the
 * longest one and nothing around it moves (no layout shift). Screen readers
 * and search engines get only the first phrase. Under reduced motion it never
 * starts, and it pauses while the pointer is over it.
 */
export function RotatingText({
  items,
  interval = 2800,
  className,
}: RotatingTextProps) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (items.length < 2 || paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(
      () => setActive((index) => (index + 1) % items.length),
      interval
    )
    return () => window.clearInterval(id)
  }, [items.length, interval, paused])

  const previous = (active - 1 + items.length) % items.length

  return (
    <>
      <span className="sr-only">{items[0]}</span>
      {/* The bottom padding keeps descenders clear of the clip; the negative
          margin gives the space back so the line height doesn't change. */}
      <span
        aria-hidden="true"
        data-nosnippet=""
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        className={cn("-mb-2 inline-grid overflow-hidden pb-2", className)}
      >
        {items.map((item, index) => (
          <span
            key={item}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,translate] duration-500 ease-out",
              index === active
                ? "translate-y-0 opacity-100"
                : index === previous
                  ? "-translate-y-full opacity-0"
                  : "translate-y-full opacity-0"
            )}
          >
            {item}
          </span>
        ))}
      </span>
    </>
  )
}
