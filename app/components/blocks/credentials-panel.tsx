import { HugeiconsIcon } from "@hugeicons/react"
import { Download04Icon } from "@hugeicons/core-free-icons"

import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"
import { SectionHeading } from "~/components/shared/section-heading"
import { capabilityStatement } from "~/content/capability"
import { credentialsCopy } from "~/content/company"
import { site } from "~/content/site"

type CredentialsPanelProps = {
  id: string
  tone?: "default" | "subtle"
}

/**
 * Registration details for tenders and procurement checks, in a card, with a
 * download of the capability statement PDF (D41).
 */
export function CredentialsPanel({ id, tone }: CredentialsPanelProps) {
  const { registration } = site
  const rows = [
    { label: "Legal name", value: registration.legalName },
    { label: "Company registration number", value: registration.companyNumber },
    { label: "Tax Identification Number (TIN)", value: registration.tin },
    { label: "Business classification", value: registration.classification },
    {
      label: "Team",
      value: `${registration.teamSize} media, creative, research and ICT professionals`,
    },
    { label: "Head office", value: site.address.full },
  ]
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-16">
        <div className="reveal lg:col-span-5">
          <SectionHeading
            id={id}
            title={credentialsCopy.title}
            lead={credentialsCopy.lead}
            action={
              <ButtonLink
                href={capabilityStatement.href}
                download
                variant="outline"
                // The label and file note wrap onto two lines on a narrow phone.
                className="h-auto min-h-11 max-w-full flex-wrap py-2"
              >
                <HugeiconsIcon icon={Download04Icon} aria-hidden="true" />
                {capabilityStatement.downloadLabel}
                <span className="text-muted-foreground">
                  ({capabilityStatement.fileNote})
                </span>
              </ButtonLink>
            }
          />
        </div>
        <dl className="reveal-2 divide-y rounded-lg bg-card px-6 lg:col-span-7 lg:px-8">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 py-5 sm:grid-cols-3 sm:gap-6"
            >
              <dt className="text-sm text-muted-foreground">{row.label}</dt>
              <dd className="font-medium tabular-nums sm:col-span-2">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
