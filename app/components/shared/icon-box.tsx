import { cn } from "~/lib/utils"

type IconBoxProps = {
  children: React.ReactNode
  className?: string
}

/**
 * The one icon treatment on the site: a small round peach badge with an orange
 * icon and no border. Inside navy sections it turns to a faint white fill and
 * the bright orange.
 */
export function IconBox({ children, className }: IconBoxProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full bg-surface-accent text-brand-accent [&_svg]:size-5",
        "group-data-[tone=inverse]/section:bg-surface-inverse-foreground/10",
        className
      )}
    >
      {children}
    </span>
  )
}
