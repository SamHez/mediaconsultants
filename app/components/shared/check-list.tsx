import { RiCheckLine } from "@remixicon/react"

import { cn } from "~/lib/utils"

type CheckListProps = {
  items: readonly string[]
  className?: string
}

/** Short trust points, such as those under the home hero. */
export function CheckList({ items, className }: CheckListProps) {
  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm">
          <RiCheckLine
            className="mt-0.5 size-5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
