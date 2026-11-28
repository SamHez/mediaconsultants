import { cn } from "~/lib/utils"

type IconBoxProps = {
  children: React.ReactNode
  className?: string
}

/**
 * The one icon treatment on the site: a small square with a hairline border.
 * Navy icon on light grounds; magenta icon and a faint white border inside
 * inverse sections. Never a tinted circle.
 */
export function IconBox({ children, className }: IconBoxProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-md border bg-background text-primary [&_svg]:size-5",
        "group-data-[tone=inverse]/section:border-surface-inverse-foreground/15 group-data-[tone=inverse]/section:bg-transparent group-data-[tone=inverse]/section:text-brand-accent",
        className
      )}
    >
      {children}
    </span>
  )
}
