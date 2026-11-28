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
      <div className="flex flex-col items-start gap-6 rounded-2xl bg-card p-8 shadow-card lg:p-12">
        <IconBox tinted>
          <ContentIcon name="compass" />
        </IconBox>
        <h1 id="not-found-title" className="text-h1">
          {notFoundPage.title}
        </h1>
        <p className="text-lead text-muted-foreground">{notFoundPage.lead}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/">{notFoundPage.actions.home}</ButtonLink>
          <ButtonLink href="/services" variant="outline">
            {notFoundPage.actions.services}
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            {notFoundPage.actions.contact}
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
