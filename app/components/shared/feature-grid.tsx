import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import type { IconName } from "~/content/icons"
import { cn } from "~/lib/utils"
import { revealStagger } from "~/lib/reveal"

type FeatureGridProps = {
  items: readonly { title: string; icon: IconName; description: string }[]
  /** Columns from `sm` (`md` for three). Four collapses to two below `lg`. */
  columns?: 2 | 3 | 4
  /** Puts each point on a `rounded-2xl` card (raised navy inside inverse sections). */
  cards?: boolean
  className?: string
}

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const

/**
 * Parallel points with an icon, a title and one or two lines: advantages,
 * values, purpose. Adapts to light and inverse sections.
 */
export function FeatureGrid({
  items,
  columns = 2,
  cards = false,
  className,
}: FeatureGridProps) {
  return (
    <ul
      className={cn(
        "grid",
        cards ? "gap-4 lg:gap-6" : "gap-x-8 gap-y-10",
        columnClasses[columns],
        className
      )}
    >
      {items.map((item, index) => (
        <li
          key={item.title}
          className={cn(
            "flex flex-col gap-4",
            revealStagger(index, columns === 2 ? 2 : 3),
            cards &&
              "rounded-2xl bg-card p-7 shadow-card group-data-[tone=inverse]/section:bg-surface-inverse-raised group-data-[tone=inverse]/section:shadow-none lg:p-8"
          )}
        >
          <IconBox>
            <ContentIcon name={item.icon} />
          </IconBox>
          <h3 className="text-h3">{item.title}</h3>
          <p className="text-muted-foreground group-data-[tone=inverse]/section:text-surface-inverse-foreground/75">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  )
}
