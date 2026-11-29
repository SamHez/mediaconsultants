import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight02Icon, Home01Icon } from "@hugeicons/core-free-icons"

import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"
import { ContentIcon } from "~/components/shared/content-icon"
import { IconBox } from "~/components/shared/icon-box"
import { notFoundPage } from "~/content/utility"

/**
 * The 404 page: one centred card under the island header. Shared by the
 * catch-all route and by routes that find no content for their address (an
 * unknown service), so the markup always matches the prerendered 404 page.
 */
export function NotFound() {
  return (
    <Section
      tone="subtle"
      spacing="top"
      containerSize="narrow"
      aria-labelledby="not-found-title"
    >
      <div className="flex flex-col items-start gap-6 rounded-lg bg-card p-8 shadow-card lg:p-12">
        <IconBox>
          <ContentIcon name="compass" />
        </IconBox>
        <h1 id="not-found-title" className="text-h1">
          {notFoundPage.title}
        </h1>
        <p className="text-lead text-muted-foreground">{notFoundPage.lead}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/">
            <HugeiconsIcon icon={Home01Icon} aria-hidden="true" />
            {notFoundPage.actions.home}
          </ButtonLink>
          <ButtonLink href="/services" variant="outline">
            {notFoundPage.actions.services}
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              data-icon="inline-end"
              aria-hidden="true"
            />
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            {notFoundPage.actions.contact}
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              data-icon="inline-end"
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
