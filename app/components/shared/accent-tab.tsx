import { cn } from "~/lib/utils"

/** The photo corner a tab sits in: top-right, top-left, bottom-left, bottom-right. */
export type AccentCorner = "tr" | "tl" | "bl" | "br"

const corners: Record<AccentCorner, string> = {
  tr: "top-0 right-0",
  tl: "top-0 left-0",
  bl: "bottom-0 left-0",
  br: "right-0 bottom-0",
}

// The same corners from `lg` up. Each resets the other three sides so it can
// replace the corner set for small screens.
const lgCorners: Record<AccentCorner, string> = {
  tr: "lg:top-0 lg:right-0 lg:bottom-auto lg:left-auto",
  tl: "lg:top-0 lg:left-0 lg:right-auto lg:bottom-auto",
  bl: "lg:bottom-0 lg:left-0 lg:top-auto lg:right-auto",
  br: "lg:right-0 lg:bottom-0 lg:top-auto lg:left-auto",
}

type AccentTabProps = {
  /** The corner on every screen size, or on small screens when `lgCorner` is set. */
  corner?: AccentCorner
  /** A different corner from `lg` up, for layouts that restack (photo below the text on a phone). */
  lgCorner?: AccentCorner
  className?: string
}

/**
 * A small orange rectangle flush in one corner of a large photo (not on small
 * card photos, blog images or page-header banners). It has square corners and
 * relies on the rounded, clipping parent it sits in (a card, `PhotoFrame`, or
 * `ResponsiveImage`) to follow the real curve. Over a bare rounded photo, pass
 * the matching `rounded-*` class. Decorative only.
 */
export function AccentTab({
  corner = "tr",
  lgCorner,
  className,
}: AccentTabProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute h-24 w-3 bg-cta",
        corners[corner],
        lgCorner && lgCorners[lgCorner],
        className
      )}
    />
  )
}
