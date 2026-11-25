import { cn } from "~/lib/utils"

type EyebrowProps = {
  /**
   * Sets the label as a press-release dateline, "KAMPALA — LABEL". Reserved
   * for the home hero and page headers so it stays a signature.
   */
  dateline?: boolean
  children: React.ReactNode
  className?: string
}

/**
 * A small uppercase label above a heading. With `dateline` it reads like the
 * opening of a press release, for example "KAMPALA — MEDIA RELATIONS".
 */
export function Eyebrow({
  dateline = false,
  children,
  className,
}: EyebrowProps) {
  return (
    <p
      className={cn(
        "text-label font-medium text-primary uppercase",
        "group-data-[tone=brand]/section:text-primary-foreground",
        "group-data-[tone=inverse]/section:text-surface-inverse-foreground/75",
        className
      )}
    >
      {dateline ? (
        <>
          Kampala <span aria-hidden="true">—</span>
          <span className="sr-only">,</span>{" "}
        </>
      ) : null}
      {children}
    </p>
  )
}
