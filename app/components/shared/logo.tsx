import { site } from "~/content/site"
import { withLogoVersion } from "~/lib/asset-version"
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
      src={withLogoVersion(
        tone === "inverse"
          ? "/images/logo/logo-inverse.webp"
          : "/images/logo/logo.webp"
      )}
      alt={site.name}
      width={640}
      height={127}
      className={cn("h-7 w-auto", className)}
    />
  )
}
