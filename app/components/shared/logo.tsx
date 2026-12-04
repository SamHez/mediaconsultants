import { site } from "~/content/site"
import { withLogoVersion } from "~/lib/asset-version"
import { cn } from "~/lib/utils"

type LogoProps = {
  /** Lazy for logos below the first screen, such as the footer. */
  loading?: "eager" | "lazy"
  className?: string
}

/** The Media Consultants Limited logo. Set the size with a height class. */
export function Logo({ loading = "eager", className }: LogoProps) {
  return (
    <img
      src={withLogoVersion("/images/logo/logo.webp")}
      alt={site.name}
      width={400}
      height={217}
      loading={loading}
      decoding="async"
      className={cn("h-12 w-auto", className)}
    />
  )
}
