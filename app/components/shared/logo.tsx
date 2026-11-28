import { site } from "~/content/site"
import { cn } from "~/lib/utils"

type LogoProps = {
  /** `inverse` is the white version for dark backgrounds. */
  tone?: "default" | "inverse"
  className?: string
}

/** The Media Consultants Limited logo. Set the size with a height class. */
export function Logo({ tone = "default", className }: LogoProps) {
  return (
    <img
      src={
        tone === "inverse"
          ? "/images/logo/logo-inverse.webp"
          : "/images/logo/logo.webp"
      }
      alt={site.name}
      width={520}
      height={109}
      className={cn("h-7 w-auto", className)}
    />
  )
}
