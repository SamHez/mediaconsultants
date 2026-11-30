import {
  ArrowRight02Icon,
  ArrowUpRight01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Link } from "react-router"

import { cn } from "~/lib/utils"

type ArrowLinkProps = {
  href: string
  children: React.ReactNode
  /** Opens in a new tab and shows the up-right arrow. */
  external?: boolean
  /** A thin orange rule under the label and arrow. For a section's one main link. */
  underlined?: boolean
  className?: string
}

/** Text link with an arrow that nudges forward on hover. */
export function ArrowLink({
  href,
  children,
  external,
  underlined,
  className,
}: ArrowLinkProps) {
  const classes = cn(
    "group/arrow-link inline-flex items-center gap-1.5 rounded-sm font-medium text-primary underline-offset-4 hover:underline",
    underlined &&
      "gap-3 rounded-none border-b border-brand-accent pb-2 hover:no-underline",
    className
  )
  const icon = (
    <HugeiconsIcon
      icon={external ? ArrowUpRight01Icon : ArrowRight02Icon}
      className="size-4 transition-transform duration-150 group-hover/arrow-link:translate-x-0.5"
      aria-hidden="true"
    />
  )

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
        {icon}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )
  }

  return (
    <Link prefetch="intent" to={href} className={classes}>
      {children}
      {icon}
    </Link>
  )
}
