import { HugeiconsIcon } from "@hugeicons/react"
import { Tick02Icon } from "@hugeicons/core-free-icons"
import { Link } from "react-router"

import { Section } from "~/components/layout/section"
import { caseStudyCopy, type CaseStudy } from "~/content/case-studies"
import { getPillar } from "~/content/services"

type CaseStudyBodyProps = { study: CaseStudy }

/**
 * The story of one case study: a facts card on the left (client, sector and
 * the services used, linked), held in view on wide screens; on the right the
 * brief, the approach, what we delivered and the results. A part the client
 * has not supplied yet is left out rather than filled in (Q7).
 */
export function CaseStudyBody({ study }: CaseStudyBodyProps) {
  const { sections, facts } = caseStudyCopy
  const pillars = study.pillars.flatMap((slug) => getPillar(slug) ?? [])

  return (
    <Section aria-label={study.client}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
        <aside className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <dl className="flex flex-col divide-y rounded-lg bg-card px-6">
            <div className="flex flex-col gap-1 py-5">
              <dt className="text-sm text-muted-foreground">{facts.client}</dt>
              <dd className="font-medium">{study.client}</dd>
            </div>
            <div className="flex flex-col gap-1 py-5">
              <dt className="text-sm text-muted-foreground">{facts.sector}</dt>
              <dd className="font-medium">{study.sector}</dd>
            </div>
            <div className="flex flex-col gap-2 py-5">
              <dt className="text-sm text-muted-foreground">
                {facts.services}
              </dt>
              {pillars.map((pillar) => (
                <dd key={pillar.slug}>
                  <Link
                    prefetch="intent"
                    to={`/services/${pillar.slug}`}
                    className="rounded-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {pillar.title}
                  </Link>
                </dd>
              ))}
            </div>
          </dl>
        </aside>

        <div className="flex flex-col gap-12 lg:col-span-8">
          {study.challenge ? (
            <section
              aria-labelledby="challenge-title"
              className="flex flex-col gap-4"
            >
              <h2 id="challenge-title" className="text-h3">
                {sections.challenge}
              </h2>
              <p className="max-w-prose text-lead">{study.challenge}</p>
            </section>
          ) : null}

          {study.strategy ? (
            <section
              aria-labelledby="strategy-title"
              className="flex flex-col gap-4"
            >
              <h2 id="strategy-title" className="text-h3">
                {sections.strategy}
              </h2>
              <p className="max-w-prose">{study.strategy}</p>
            </section>
          ) : null}

          <section
            aria-labelledby="execution-title"
            className="flex flex-col gap-5"
          >
            <h2 id="execution-title" className="text-h3">
              {sections.execution}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {study.execution.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg bg-surface-subtle p-5"
                >
                  <HugeiconsIcon
                    icon={Tick02Icon}
                    className="mt-0.5 size-5 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {study.impact?.length ? (
            <section
              aria-labelledby="impact-title"
              className="flex flex-col gap-5"
            >
              <h2 id="impact-title" className="text-h3">
                {sections.impact}
              </h2>
              <ul className="flex flex-col gap-3">
                {study.impact.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      className="mt-0.5 size-5 shrink-0 text-brand-accent"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </Section>
  )
}
