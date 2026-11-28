import { Section } from "~/components/layout/section"
import { PageHeader } from "~/components/shared/page-header"
import { Prose } from "~/components/shared/prose"
import { site } from "~/content/site"
import type { RouteHandle } from "~/lib/route-handle"
import { breadcrumbSchema, type Crumb } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

export const handle: RouteHandle = { clearHeader: true }

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Privacy policy", path: "/privacy" },
]

export function meta() {
  return buildMeta({
    title: "Privacy Policy | Media Consultants Limited",
    description:
      "How Media Consultants Limited collects, uses and protects personal information shared through this website.",
    path: "/privacy",
    jsonLd: [breadcrumbSchema(crumbs)],
  })
}

/**
 * DRAFT. Written by the web team and not legal advice. The client must review
 * it before launch (docs/CHECKLIST.md, Phase 4).
 */
export default function Privacy() {
  return (
    <>
      <PageHeader
        breadcrumbs={crumbs}
        title="How we handle your information"
        lead="Last updated 25 November 2026."
      />
      <Section spacing="compact" containerSize="narrow">
        <Prose>
          <p>
            {site.name} (&ldquo;MCL&rdquo;, &ldquo;we&rdquo;) is registered in
            Uganda under company number {site.registration.companyNumber}. This
            policy explains what personal information we collect through this
            website, why, and what you can ask us to do with it.
          </p>

          <h2>What we collect</h2>
          <p>
            When you use the contact form we collect your name, email address,
            the service you are interested in and your message. You may also
            give us your organisation and phone number. We collect nothing else
            through the form.
          </p>

          <h2>Why we collect it</h2>
          <p>
            We use this information only to reply to your enquiry and to discuss
            the work you have asked about.
          </p>

          <h2>Who sees it</h2>
          <p>
            Your enquiry is sent by email to our team at {site.email}. We do not
            sell your information or share it with third parties for marketing.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiries for as long as needed to respond and to keep a
            record of our business discussions. You can ask us to delete your
            enquiry at any time.
          </p>

          <h2>Your rights</h2>
          <p>
            Under Uganda&rsquo;s Data Protection and Privacy Act, 2019, you may
            ask to see the personal information we hold about you, to correct
            it, or to have it deleted. To do so, email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
            <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.
          </p>

          <h2>Contact</h2>
          <p>
            {site.name}, {site.address.full}.
          </p>
        </Prose>
      </Section>
    </>
  )
}
