import { Section } from "~/components/layout/section"
import { InsightCard } from "~/components/shared/insight-card"
import type { InsightPost } from "~/content/insights"
import { revealStagger } from "~/lib/reveal"
import { cn } from "~/lib/utils"

type InsightsGridProps = {
  id: string
  title: string
  posts: readonly InsightPost[]
  linkLabel: string
  /** Shows the first post as a wide card above the grid (Insights index). */
  featureFirst?: boolean
  tone?: "default" | "subtle"
}

/**
 * Insights posts as cards, three across on wide screens. With `featureFirst`
 * the newest post runs full width above the others. Renders nothing when
 * there are no posts.
 */
export function InsightsGrid({
  id,
  title,
  posts,
  linkLabel,
  featureFirst = false,
  tone = "default",
}: InsightsGridProps) {
  if (posts.length === 0) return null
  const [first, ...rest] = posts
  const featured = featureFirst ? first : undefined
  const grid = featureFirst ? rest : posts

  return (
    <Section tone={tone} aria-labelledby={id}>
      <h2 id={id} className="reveal text-h2">
        {title}
      </h2>
      {featured ? (
        <div className="mt-10 reveal lg:mt-12">
          <InsightCard post={featured} linkLabel={linkLabel} feature />
        </div>
      ) : null}
      {grid.length > 0 ? (
        // Two posts sit side by side; three or more run three across.
        <ul
          className={cn(
            "mt-6 grid gap-4 md:grid-cols-2 lg:gap-6",
            grid.length >= 3 && "lg:grid-cols-3"
          )}
        >
          {grid.map((post, index) => (
            <li key={post.slug} className={revealStagger(index)}>
              <InsightCard post={post} linkLabel={linkLabel} />
            </li>
          ))}
        </ul>
      ) : null}
    </Section>
  )
}
