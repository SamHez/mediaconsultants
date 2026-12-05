import { Section } from "~/components/layout/section"
import { CaseStudyCard } from "~/components/shared/case-study-card"
import type { CaseStudy } from "~/content/case-studies"
import { revealStagger } from "~/lib/reveal"

type CaseStudyGridProps = {
  id: string
  title: string
  lead?: string
  studies: readonly CaseStudy[]
  linkLabel: string
  tone?: "default" | "subtle"
}

/**
 * Case studies as cards, three across on wide screens, under a centred
 * heading. Renders nothing when there are no studies to show (D40).
 */
export function CaseStudyGrid({
  id,
  title,
  lead,
  studies,
  linkLabel,
  tone = "default",
}: CaseStudyGridProps) {
  if (studies.length === 0) return null

  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {lead ? (
          <p className="text-lead text-muted-foreground">{lead}</p>
        ) : null}
      </div>
      <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {studies.map((study, index) => (
          <li key={study.slug} className={revealStagger(index)}>
            <CaseStudyCard study={study} linkLabel={linkLabel} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
