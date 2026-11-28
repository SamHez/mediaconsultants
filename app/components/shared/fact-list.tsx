import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import type { IconName } from "~/content/icons"
import { cn } from "~/lib/utils"

type FactListProps = {
  items: readonly { icon: IconName; value: string; label: string }[]
  className?: string
}

/** Short, true facts with an icon each: team size, office, registration. */
export function FactList({ items, className }: FactListProps) {
  return (
    <ul className={cn("flex flex-col divide-y border-y", className)}>
      {items.map((fact) => (
        <li key={fact.value} className="flex items-center gap-4 py-4">
          <IconBox>
            <ContentIcon name={fact.icon} />
          </IconBox>
          <span className="flex flex-col">
            <span className="font-medium text-foreground">{fact.value}</span>
            <span className="text-sm text-muted-foreground">{fact.label}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
