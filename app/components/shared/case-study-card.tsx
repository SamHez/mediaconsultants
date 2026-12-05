import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon } from "@hugeicons/core-free-icons"
import { Link } from "react-router"

import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import { Badge } from "~/components/ui/badge"
import type { CaseStudy } from "~/content/case-studies"
import { partnerLogos } from "~/content/company"

type CaseStudyCardProps = {
  study: CaseStudy
  linkLabel: string
  headingLevel?: "h2" | "h3"
}

/**
 * One case study as a `rounded-lg` card: client logo and sector badge, client name
 * (the whole card links through it), one line on what we did. No photo until
 * the client supplies project photography (Q9): a stock photo here would
 * suggest it shows the client's project.
 */
export function CaseStudyCard({
  study,
  linkLabel,
  headingLevel: Heading = "h3",
}: CaseStudyCardProps) {
  const logo = partnerLogos.find((partner) => partner.name === study.client)

  return (
    <article className="group/card relative flex h-full flex-col gap-5 rounded-lg bg-card p-6 transition-colors duration-200 hover:bg-card-hover lg:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {logo ? (
          <img
            src={logo.logo}
            alt=""
            width={80}
            height={64}
            loading="lazy"
            decoding="async"
            className="h-16 w-20 shrink-0 rounded-md bg-background object-contain p-1"
          />
        ) : (
          <IconBox>
            <ContentIcon name={study.icon} />
          </IconBox>
        )}
        <Badge
          variant="secondary"
          className="h-auto max-w-full py-1 whitespace-normal"
        >
          {study.sector}
        </Badge>
      </div>
      <div className="flex flex-col gap-2">
        <Heading className="text-h3">
          <Link
            to={`/work/${study.slug}`}
            className="rounded-sm after:absolute after:inset-0"
          >
            {study.client}
          </Link>
        </Heading>
        <p className="text-muted-foreground">{study.summary}</p>
      </div>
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
    </article>
  )
}
