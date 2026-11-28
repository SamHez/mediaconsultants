import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { Prose } from "~/components/shared/prose"
import {
  insightsCopy,
  type InsightBlock,
  type InsightPost,
} from "~/content/insights"
import { getPillar } from "~/content/services"

type InsightArticleProps = { post: InsightPost }

function Block({ block }: { block: InsightBlock }) {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    default:
      return <p>{block.text}</p>
  }
}

/**
 * The body of an Insights post: the text in `Prose` at lead size with generous
 * spacing, in one centred reading column, then a link to the related practice
 * area. The cover photo, byline and date sit in the photo header above.
 */
export function InsightArticle({ post }: InsightArticleProps) {
  const pillar = getPillar(post.pillar)

  return (
    <Section aria-label={post.title}>
      <article className="mx-auto flex max-w-prose flex-col gap-12 text-lead">
        <Prose className="gap-6 [&_h2]:mt-8">
          {post.body.map((block, index) => (
            <Block key={index} block={block} />
          ))}
        </Prose>
        {pillar ? (
          <div className="flex flex-col gap-2 border-t pt-8">
            <p className="text-sm text-muted-foreground">
              {insightsCopy.relatedService}
            </p>
            <ArrowLink href={`/services/${pillar.slug}`}>
              {pillar.title}
            </ArrowLink>
          </div>
        ) : null}
      </article>
    </Section>
  )
}
