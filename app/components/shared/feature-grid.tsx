import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import type { IconName } from "~/content/icons"
import { cn } from "~/lib/utils"

type FeatureGridProps = {
  items: readonly { title: string; icon: IconName; description: string }[]
  /** Columns from `sm` up. Four collapses to two below `lg`. */
  columns?: 2 | 3 | 4
  className?: string
}

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const

/**
 * Parallel points with an icon, a title and one or two lines: advantages,
 * values, purpose. Adapts to light and inverse sections.
 */
export function FeatureGrid({
  items,
  columns = 2,
  className,
}: FeatureGridProps) {
  return (
    <ul
      className={cn("grid gap-x-8 gap-y-10", columnClasses[columns], className)}
    >
      {items.map((item) => (
        <li key={item.title} className="flex flex-col gap-4">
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
