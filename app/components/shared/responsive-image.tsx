import { RiImageLine } from "@remixicon/react"

import { cn } from "~/lib/utils"

const ratios = {
  "4/3": "aspect-4/3",
  "3/2": "aspect-3/2",
  "4/5": "aspect-4/5",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
} as const

type ResponsiveImageProps = {
  /** Image URL. Leave empty to show a neutral placeholder until the photo exists. */
  src?: string
  /** Describes what is in the photo. Never "image of". */
  alt: string
  ratio: keyof typeof ratios
  /** The first image on a page (the LCP element). Loads eagerly at high priority. */
  priority?: boolean
  sizes?: string
  className?: string
}

/** The only way pages render photographs. Always sets dimensions and loading. */
export function ResponsiveImage({
  src,
  alt,
  ratio,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  className,
}: ResponsiveImageProps) {
  const frame = cn(
    "w-full overflow-hidden rounded-lg bg-muted",
    ratios[ratio],
    className
  )

  if (!src) {
    return (
      <div className={cn(frame, "grid place-items-center")} aria-hidden="true">
        <RiImageLine
          className="size-8 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
    )
  }

  return (
    <div className={frame}>
      <img
        src={src}
        alt={alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="size-full object-cover"
      />
    </div>
  )
}
