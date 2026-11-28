import { cn } from "~/lib/utils"

/**
 * A hand-drawn curly arrow that points down and to the right: it swoops, loops
 * once and ends in an arrowhead. Purely decorative. The drawing is the
 * `hand-arrow.png` mask (source in assets-src/decor), filled with the text
 * colour, so set the colour with a `text-*` class and the size with width and
 * height. It is wiped in from the left the first time it scrolls into view,
 * and shown in full without JavaScript or with reduced motion.
 */
export function HandArrow({ className }: { className?: string }) {
  return (
    <div className={cn("reveal-draw", className)} aria-hidden="true">
      <span className="block size-full hand-arrow" />
    </div>
  )
}
