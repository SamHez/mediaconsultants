import { HugeiconsIcon } from "@hugeicons/react"
import { Image01Icon } from "@hugeicons/core-free-icons"

import { AccentTab, type AccentCorner } from "~/components/shared/accent-tab"
import { cn } from "~/lib/utils"

const ratios = {
  "4/3": "aspect-4/3",
  "3/2": "aspect-3/2",
  "4/5": "aspect-4/5",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
  "21/9": "aspect-21/9",
  // Fills its parent. The parent decides the height.
  fill: "h-full",
} as const

// Intrinsic size hints for each ratio. CSS sizes the image from its frame, so
// these only tell the browser the shape before the file arrives.
const dimensions = {
  "4/3": [1200, 900],
  "3/2": [1200, 800],
  "4/5": [1200, 1500],
  "1/1": [1000, 1000],
  "16/9": [1280, 720],
  "21/9": [1260, 540],
  fill: [1440, 810],
} as const satisfies Record<keyof typeof ratios, readonly [number, number]>

const focuses = {
  center: "object-center",
  top: "object-top",
  left: "object-left",
  right: "object-right",
  third: "object-third",
} as const

type ResponsiveImageProps = {
  /** Image URL. Leave empty to show a neutral placeholder until the photo exists. */
  src?: string
  /** Width variants, as an img srcset string. */
  srcSet?: string
  /** Describes what is in the photo. Never "image of". */
  alt: string
  ratio: keyof typeof ratios
  /** Which part of the photo stays in view when it is cropped to the ratio. */
  focus?: keyof typeof focuses
  /** The first image on a page (the LCP element). Loads eagerly at high priority. */
  priority?: boolean
  /** Square corners, for photographs that run edge to edge. */
  square?: boolean
  sizes?: string
  /** Puts the orange accent tab in this corner. Large photos only. */
  accent?: AccentCorner
  /** A different corner from `lg` up, when the layout restacks. */
  accentLg?: AccentCorner
  className?: string
}

/** The only way pages render photographs. Always sets dimensions and loading. */
export function ResponsiveImage({
  src,
  srcSet,
  alt,
  ratio,
  focus = "center",
  priority = false,
  square = false,
  sizes,
  accent,
  accentLg,
  className,
}: ResponsiveImageProps) {
  // A portrait crop of a landscape photo uses only part of the picture, so it
  // needs a larger file than its on-screen width suggests.
  const sizesHint =
    sizes ??
    (ratio === "4/5"
      ? "(min-width: 1024px) 1200px, 220vw"
      : "(min-width: 1024px) 40vw, 100vw")

  const frame = cn(
    "relative w-full overflow-hidden bg-muted",
    !square && "rounded-lg",
    ratios[ratio],
    className
  )

  if (!src) {
    return (
      <div className={cn(frame, "grid place-items-center")} aria-hidden="true">
        <HugeiconsIcon
          icon={Image01Icon}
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
        srcSet={srcSet}
        alt={alt}
        sizes={sizesHint}
        width={dimensions[ratio][0]}
        height={dimensions[ratio][1]}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={cn("size-full object-cover", focuses[focus])}
      />
      {accent ? <AccentTab corner={accent} lgCorner={accentLg} /> : null}
    </div>
  )
}
