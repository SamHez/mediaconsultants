import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useEffect, useId, useRef, useState } from "react"

import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { InsightCard } from "~/components/shared/insight-card"
import { Button } from "~/components/ui/button"
import { insightsCopy, postsByDate } from "~/content/insights"

export function InsightsSlider() {
  const titleId = useId()
  const trackId = useId()
  const track = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: true })

  function updateEdges() {
    const element = track.current
    if (!element) return
    const start = element.scrollLeft <= 1
    const end =
      element.scrollWidth - element.clientWidth - element.scrollLeft <= 1
    setEdges((previous) =>
      previous.start === start && previous.end === end
        ? previous
        : { start, end }
    )
  }

  useEffect(() => {
    const element = track.current
    if (!element) return
    const observer = new ResizeObserver(updateEdges)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  function move(direction: -1 | 1) {
    const element = track.current
    if (!element) return
    const gap = parseFloat(getComputedStyle(element).columnGap)
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    element.scrollBy({
      left: direction * (element.clientWidth + gap),
      behavior: reducedMotion ? "instant" : "smooth",
    })
  }

  if (postsByDate.length === 0) return null

  return (
    <Section tone="subtle" spacing="compact" aria-labelledby={titleId}>
      <div className="reveal flex flex-wrap items-center justify-between gap-4">
        <h2 id={titleId} className="text-h2">
          Latest Insights
        </h2>
        <div className="flex flex-wrap items-center gap-4">
          <ArrowLink href="/insights">View all insights</ArrowLink>
          {!edges.start || !edges.end ? (
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous insights"
                aria-controls={trackId}
                disabled={edges.start}
                onClick={() => move(-1)}
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next insights"
                aria-controls={trackId}
                disabled={edges.end}
                onClick={() => move(1)}
              >
                <HugeiconsIcon icon={ArrowRight02Icon} aria-hidden="true" />
              </Button>
            </div>
          ) : null}
        </div>
      </div>
      <ul
        id={trackId}
        ref={track}
        onScroll={updateEdges}
        className="reveal-2 mt-6 grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-4 overflow-x-auto pb-2 sm:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-3rem)/3)] lg:gap-6"
      >
        {postsByDate.map((post) => (
          <li key={post.slug} className="min-w-0 snap-start">
            <InsightCard post={post} linkLabel={insightsCopy.cardLink} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
