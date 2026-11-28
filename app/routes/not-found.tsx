import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"
import { site } from "~/content/site"
import type { RouteHandle } from "~/lib/route-handle"
import { buildMeta } from "~/lib/seo"

export const handle: RouteHandle = { clearHeader: true }

export function meta() {
  return buildMeta({
    title: "Page not found | Media Consultants Limited",
    description:
      "The page you were looking for could not be found. Return to the Media Consultants Limited home page.",
    path: "/404",
    noindex: true,
  })
}

export default function NotFound() {
  return (
    <Section aria-labelledby="not-found-title">
      <div className="flex max-w-xl flex-col items-start gap-6 py-8">
        <h1 id="not-found-title" className="text-h1">
          We couldn&rsquo;t find that page
        </h1>
        <p className="text-lead text-muted-foreground">
          The link may be out of date, or the page may have moved. Try one of
          these instead, or call us on {site.phone.display}.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/services" variant="outline">
            Our services
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </Section>
  )
}
