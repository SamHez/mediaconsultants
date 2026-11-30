import { site } from "~/content/site"
import { withLogoVersion } from "~/lib/asset-version"
import { cn } from "~/lib/utils"

type LogoProps = {
  /** `inverse` is the white version for dark backgrounds. */
  tone?: "default" | "inverse"
  /** Lazy for logos below the first screen, such as the footer. */
  loading?: "eager" | "lazy"
  className?: string
}

/** The Media Consultants Limited logo. Set the size with a height class. */
export function Logo({
  tone = "default",
  loading = "eager",
  className,
}: LogoProps) {
  return (
    <img
      src={withLogoVersion(
        tone === "inverse"
          ? "/images/logo/logo-inverse.webp"
          : "/images/logo/logo.webp"
      )}
      alt={site.name}
      width={400}
      height={79}
      loading={loading}
      decoding="async"
      className={cn("h-7 w-auto", className)}
    />
  )
}
