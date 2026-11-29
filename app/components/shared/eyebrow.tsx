import { cn } from "~/lib/utils"

/**
 * The small uppercase label above a section heading ("Our clients"). Rust
 * orange on light grounds; inside navy sections the token steps up to the
 * bright orange on its own. It takes the alignment of its parent.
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
        className
      )}
    >
      {children}
    </p>
  )
}
