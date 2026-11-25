import { site } from "~/content/site"
import { cn } from "~/lib/utils"

type LogoProps = {
  tone?: "default" | "inverse"
  className?: string
}

/**
 * Placeholder logo: a monitor with a cursor, after the client's PC-and-mouse
 * concept. Replace with the final SVG when it arrives (open question Q12).
 */
export function Logo({ tone = "default", className }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-semibold tracking-tight",
        tone === "inverse"
          ? "text-surface-inverse-foreground"
          : "text-foreground",
        className
      )}
    >
      <svg
        viewBox="0 0 32 32"
        className={cn(
          "size-8 shrink-0",
          tone === "inverse" ? "text-white" : "text-primary"
        )}
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2.5"
          y="4.5"
          width="27"
          height="18"
          rx="3"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M11 28h10"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M13 9.5l9.5 4.2-4 1.2-1.6 4z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-lg leading-none">
        {site.shortName}
        <span className="sr-only"> {site.name}</span>
      </span>
    </span>
  )
}
