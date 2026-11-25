import { Eyebrow } from "~/components/shared/eyebrow"
import { cn } from "~/lib/utils"

type SectionHeadingProps = {
  eyebrow?: string
  /** Set the eyebrow as a "KAMPALA — LABEL" dateline. Page headers only. */
  dateline?: boolean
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
  eyebrow,
  dateline,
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
        {eyebrow ? <Eyebrow dateline={dateline}>{eyebrow}</Eyebrow> : null}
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
                "max-w-prose text-lead text-muted-foreground",
                "group-data-[tone=brand]/section:text-primary-foreground",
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
