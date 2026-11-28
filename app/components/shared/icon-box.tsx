import { cn } from "~/lib/utils"

type IconBoxProps = {
  children: React.ReactNode
  className?: string
}

/**
 * The one icon treatment on the site: a small round badge filled with a soft
 * navy tint and no border. Navy icon on light grounds; magenta icon on a faint
 * white fill inside inverse sections.
 */
export function IconBox({ children, className }: IconBoxProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full bg-surface-tint text-primary [&_svg]:size-5",
        "group-data-[tone=inverse]/section:bg-surface-inverse-foreground/10 group-data-[tone=inverse]/section:text-brand-accent",
        className
      )}
    >
      {children}
    </span>
  )
}
