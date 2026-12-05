import { Section } from "~/components/layout/section"
import { InsightCard } from "~/components/shared/insight-card"
import type { InsightPost } from "~/content/insights"
import { revealStagger } from "~/lib/reveal"

type InsightsGridProps = {
  id: string
  title: string
  posts: readonly InsightPost[]
  linkLabel: string
  children?: React.ReactNode
  tone?: "default" | "subtle"
}

/** Uniform article cards, three across on desktop. */
export function InsightsGrid({
  id,
  title,
  posts,
  linkLabel,
  children,
  tone = "default",
}: InsightsGridProps) {
  if (posts.length === 0) return null
  return (
    <Section tone={tone} aria-labelledby={id}>
      <h2 id={id} className="reveal text-h2">
        {title}
      </h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {posts.map((post, index) => (
          <li key={post.slug} className={revealStagger(index)}>
            <InsightCard post={post} linkLabel={linkLabel} />
          </li>
        ))}
      </ul>
      {children}
    </Section>
  )
}
