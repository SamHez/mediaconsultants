import { AccentTab, type AccentCorner } from "~/components/shared/accent-tab"
import { cn } from "~/lib/utils"

type PhotoFrameProps = {
  /** A `ResponsiveImage`. */
  children: React.ReactNode
  /** Short lines for a white label card on the photo, set in small capitals. */
  label?: readonly string[]
  /** Which corner the orange tab sits in. Default top-right. */
  corner?: AccentCorner
  className?: string
}

/**
 * A photo with the site's accent treatment (after the reference): an
 * orange tab inside the top-right corner and, optionally, a white label card with an
 * orange rule on its left, near the top-left corner.
 */
export function PhotoFrame({
  children,
  label,
  corner,
  className,
}: PhotoFrameProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="relative overflow-hidden rounded-lg">
        {children}
        <AccentTab corner={corner} />
      </div>
      {label?.length ? (
        <p className="absolute top-6 left-6 border-l-2 border-cta bg-background px-4 py-3 text-xs leading-relaxed font-medium tracking-widest text-foreground uppercase">
          {label.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      ) : null}
    </div>
  )
}
