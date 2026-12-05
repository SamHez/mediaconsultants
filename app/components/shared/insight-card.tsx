import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { Link } from "react-router"

import { ResponsiveImage } from "~/components/shared/responsive-image"
import { Badge } from "~/components/ui/badge"
import { photos } from "~/content/images"
import { formatPostDate, type InsightPost } from "~/content/insights"
import { getPillar } from "~/content/services"

type InsightCardProps = {
  post: InsightPost
  linkLabel: string
  headingLevel?: "h2" | "h3"
}

/**
 * One Insights post as a `rounded-lg` card: cover photo, practice-area badge
 * and date, title (the whole card links through it), description and link.
 */
export function InsightCard({
  post,
  linkLabel,
  headingLevel: Heading = "h3",
}: InsightCardProps) {
  const pillar = getPillar(post.pillar)

  return (
    <article className="group/card relative flex h-full flex-col overflow-hidden rounded-lg bg-card transition-colors duration-200 hover:bg-card-hover">
      <ResponsiveImage
        {...photos[post.cover]}
        alt={post.coverAlt}
        ratio="16/9"
        square
        className="[&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover/card:[&_img]:scale-105"
        sizes="(min-width: 1024px) 410px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col gap-4 p-6 lg:p-7">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          {pillar ? <Badge variant="secondary">{pillar.short}</Badge> : null}
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </div>
        <Heading className="text-h3">
          <Link
            to={`/insights/${post.slug}`}
            className="rounded-sm after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </Heading>
        <p className="text-muted-foreground">{post.description}</p>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-primary"
        >
          {linkLabel}
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            className="size-4 transition-transform duration-150 group-hover/card:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  )
}
