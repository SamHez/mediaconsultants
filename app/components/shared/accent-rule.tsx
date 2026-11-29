import { cn } from "~/lib/utils"

/**
 * A short orange line that closes a block of text, like the reference's accent
 * line under a paragraph. Decorative only.
 */
export function AccentRule({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("block h-0.5 w-16 rounded-full bg-brand-accent", className)}
    />
  )
}
