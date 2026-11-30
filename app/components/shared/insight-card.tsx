import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { Link } from "react-router"

import { ResponsiveImage } from "~/components/shared/responsive-image"
import { Badge } from "~/components/ui/badge"
import { photos } from "~/content/images"
import { formatPostDate, type InsightPost } from "~/content/insights"
import { getPillar } from "~/content/services"
import { cn } from "~/lib/utils"

type InsightCardProps = {
  post: InsightPost
  linkLabel: string
  /** A wide card with the photo beside the text, for the newest post. */
  feature?: boolean
  headingLevel?: "h2" | "h3"
}

/**
 * One Insights post as a `rounded-lg` card: cover photo, practice-area badge
 * and date, title (the whole card links through it), description and link.
 */
export function InsightCard({
  post,
  linkLabel,
  feature = false,
  headingLevel: Heading = "h3",
}: InsightCardProps) {
  const pillar = getPillar(post.pillar)

  return (
    <article
      className={cn(
        "group/card relative flex h-full flex-col overflow-hidden rounded-lg bg-card transition-colors duration-200 hover:bg-card-hover",
        feature && "lg:grid lg:grid-cols-12"
      )}
    >
      <ResponsiveImage
        {...photos[post.cover]}
        alt={post.coverAlt}
        ratio="16/9"
        square
        className={cn(
          "[&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-out group-hover/card:[&_img]:scale-105",
          feature && "lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-80"
        )}
        sizes={
          feature
            ? "(min-width: 1024px) 760px, 100vw"
            : "(min-width: 768px) 400px, 100vw"
        }
      />
      <div
        className={cn(
          "flex flex-1 flex-col gap-4 p-6 lg:p-7",
          feature && "lg:col-span-5 lg:justify-center lg:p-10"
        )}
      >
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          {pillar ? <Badge variant="secondary">{pillar.short}</Badge> : null}
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </div>
        <Heading className={feature ? "text-h2" : "text-h3"}>
          <Link
            prefetch="intent"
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
