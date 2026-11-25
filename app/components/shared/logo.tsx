import { site } from "~/content/site"
import { cn } from "~/lib/utils"

type LogoProps = {
  tone?: "default" | "inverse"
  className?: string
}

/**
 * Placeholder logo: a monitor with a cursor, after the client's PC-and-mouse
 * concept, beside the company name. Replace the mark with the final SVG when
 * it arrives (open question Q12).
 */
export function Logo({ tone = "default", className }: LogoProps) {
  const inverse = tone === "inverse"
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 32 32"
        className={cn(
          "size-9 shrink-0",
          inverse ? "text-white" : "text-primary"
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
      <span
        className={cn(
          "flex flex-col gap-1 leading-none",
          inverse ? "text-surface-inverse-foreground" : "text-foreground"
        )}
      >
        <span className="text-lg font-semibold tracking-tight">
          Media Consultants
        </span>
        <span
          className={cn(
            "text-xs font-medium tracking-widest uppercase",
            inverse
              ? "text-surface-inverse-foreground/70"
              : "text-muted-foreground"
          )}
        >
          Limited · {site.address.city}
        </span>
      </span>
    </span>
  )
}
