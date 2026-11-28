import { cn } from "~/lib/utils"

/**
 * The small uppercase label above a section heading ("Our clients"). Magenta
 * on light grounds, brighter magenta inside inverse sections. It takes the
 * alignment of its parent.
 */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        "text-sm font-medium tracking-wide text-brand-accent-strong uppercase",
        "group-data-[tone=inverse]/section:text-brand-accent",
        className
      )}
    >
      {children}
    </p>
  )
}
