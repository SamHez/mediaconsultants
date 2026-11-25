import { RiArrowRightSLine } from "@remixicon/react"
import { Link } from "react-router"

import type { Crumb } from "~/lib/schema"

type BreadcrumbsProps = { items: Crumb[] }

/** Trail for inner pages. The same list feeds the BreadcrumbList JSON-LD. */
export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={item.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className="text-foreground">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    to={item.path}
                    className="rounded-sm underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {item.name}
                  </Link>
                  <RiArrowRightSLine className="size-4" aria-hidden="true" />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
