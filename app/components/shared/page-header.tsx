import { Breadcrumbs } from "~/components/layout/breadcrumbs"
import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import type { Crumb } from "~/lib/schema"

type PageHeaderProps = {
  breadcrumbs: Crumb[]
  eyebrow: string
  title: string
  lead?: React.ReactNode
  /** Optional media shown beside the text on wide screens. */
  media?: React.ReactNode
  /** Buttons or links under the lead. */
  actions?: React.ReactNode
}

/** Top of every inner page. Renders the page's only h1. */
export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  media,
  actions,
}: PageHeaderProps) {
  return (
    <Section spacing="compact" aria-labelledby="page-title">
      <div className="flex flex-col gap-8">
        <Breadcrumbs items={breadcrumbs} />
        <div
          className={
            media
              ? "grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-12"
              : undefined
          }
        >
          <div
            className={
              media
                ? "flex flex-col gap-8 lg:col-span-7"
                : "flex flex-col gap-8"
            }
          >
            <SectionHeading
              as="h1"
              id="page-title"
              eyebrow={eyebrow}
              dateline
              title={title}
              lead={lead}
            />
            {actions ? (
              <div className="flex flex-wrap gap-3">{actions}</div>
            ) : null}
          </div>
          {media ? <div className="lg:col-span-5">{media}</div> : null}
        </div>
      </div>
    </Section>
  )
}
