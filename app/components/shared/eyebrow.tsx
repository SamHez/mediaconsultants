import { cn } from "~/lib/utils"

type EyebrowProps = {
  /** Dateline place. Defaults to Kampala. */
  place?: string
  children: React.ReactNode
  className?: string
}

/**
 * The site's signature detail: a section label set like a press-release
 * dateline, for example "KAMPALA — MEDIA RELATIONS".
 */
export function Eyebrow({
  place = "Kampala",
  children,
  className,
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-label font-medium text-primary uppercase",
        "group-data-[tone=brand]/section:text-primary-foreground/85",
        "group-data-[tone=inverse]/section:text-surface-inverse-foreground/75",
        className
      )}
    >
      {place} <span aria-hidden="true">—</span>
      <span className="sr-only">,</span> {children}
    </p>
  )
}
