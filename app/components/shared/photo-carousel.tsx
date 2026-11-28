import { useEffect, useState } from "react"

import { PillarIcon } from "~/components/shared/pillar-icon"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import type { PillarIcon as PillarIconName } from "~/content/services"
import { cn } from "~/lib/utils"

export type CarouselSlide = {
  src: string
  srcSet: string
  alt: string
  caption: string
  icon: PillarIconName
  focus?: "center" | "top" | "left" | "right"
}

type PhotoCarouselProps = {
  slides: readonly CarouselSlide[]
  /** Names the carousel for screen readers. */
  label: string
  /** Sizes hint for the photos. */
  sizes: string
  /** Milliseconds each photo stays up. */
  interval?: number
  className?: string
}

/**
 * Photos that cross-fade one after another, each with a pill caption. It fills
 * its parent, which decides the size. It stops while the pointer is over it
 * and does not move at all when the reader asks for reduced motion. It has no
 * controls: the photos are illustrative, and every practice area they show is
 * linked from the card beside it.
 */
export function PhotoCarousel({
  slides,
  label,
  sizes,
  interval = 5000,
  className,
}: PhotoCarouselProps) {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  const running = !hovered && !reducedMotion && slides.length > 1

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % slides.length),
      interval
    )
    return () => window.clearTimeout(timer)
  }, [running, index, interval, slides.length])

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      className={cn("relative size-full", className)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {slides.map((slide, i) => {
        const active = i === index
        return (
          <div
            key={slide.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={active ? undefined : true}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              active ? "opacity-100" : "opacity-0"
            )}
          >
            <ResponsiveImage
              src={slide.src}
              srcSet={slide.srcSet}
              alt={slide.alt}
              ratio="fill"
              square
              focus={slide.focus}
              priority={i === 0}
              sizes={sizes}
            />
            <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-background py-2 pr-4 pl-3 text-sm font-medium text-foreground">
              <PillarIcon
                name={slide.icon}
                className="size-4 text-brand-accent"
              />
              {slide.caption}
            </p>
          </div>
        )
      })}
    </div>
  )
}
