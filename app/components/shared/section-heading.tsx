import { cn } from "~/lib/utils"

type SectionHeadingProps = {
  title: string
  lead?: React.ReactNode
  as?: "h1" | "h2"
  /** "split" puts the lead beside the title on wide screens. */
  align?: "start" | "split"
  /** Optional link or button shown beside the heading on wide screens. */
  action?: React.ReactNode
  id?: string
  className?: string
}

/** The standard heading block for every section. */
export function SectionHeading({
  title,
  lead,
  as: Tag = "h2",
  align = "start",
  action,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "split" && "lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-8",
        className
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-4",
          align === "split" && "lg:col-span-7"
        )}
      >
        <Tag
          id={id}
          className={cn(Tag === "h1" ? "text-h1" : "text-h2", "max-w-heading")}
        >
          {title}
        </Tag>
      </div>
      {lead || action ? (
        <div
          className={cn(
            "flex flex-col items-start gap-5",
            align === "split" && "lg:col-span-5"
          )}
        >
          {lead ? (
            <p
              className={cn(
                // A page title's lead is kept to two lines on wide screens.
                Tag === "h1" ? "max-w-2xl" : "max-w-prose",
                "text-lead text-muted-foreground",
                "group-data-[tone=inverse]/section:text-surface-inverse-foreground/80"
              )}
            >
              {lead}
            </p>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  )
}
