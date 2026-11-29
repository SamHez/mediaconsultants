import {
  ArrowRight02Icon,
  Briefcase01Icon,
  SearchVisualIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { FooterCta } from "~/components/blocks/footer-cta"
import { Section } from "~/components/layout/section"
import { ButtonLink } from "~/components/shared/button-link"
import { Logo } from "~/components/shared/logo"
import { PillarIcon } from "~/components/shared/pillar-icon"
import { pillars } from "~/content/services"
import { buildMeta } from "~/lib/seo"

/*
  Dev-only design specimen (redesign plan, phase 1). Not registered in
  production builds, not prerendered, not in the sitemap. Sample text here is
  tooling, not site copy, so it lives inline rather than in app/content.
*/

export function meta() {
  return buildMeta({
    title: "Style guide | Media Consultants Limited",
    description: "Internal design specimen for the v2 redesign.",
    path: "/styleguide",
    noindex: true,
  })
}

const swatches = [
  {
    name: "primary",
    note: "navy-900 #0F173D · text, dark bands, quiet buttons",
    className: "bg-primary",
  },
  { name: "primary-hover", note: "navy-700", className: "bg-primary-hover" },
  {
    name: "surface-inverse-raised",
    note: "navy-800 · cards inside navy sections",
    className: "bg-surface-inverse-raised",
  },
  {
    name: "cta",
    note: "orange-500 #ED743B · the main call to action, navy label",
    className: "bg-cta",
  },
  {
    name: "brand-accent",
    note: "orange-600 · marks, icons, rules, focus ring",
    className: "bg-brand-accent",
  },
  {
    name: "brand-accent-strong",
    note: "orange-700 #B84416 · eyebrows, orange text",
    className: "bg-brand-accent-strong",
  },
  {
    name: "surface-accent",
    note: "orange-100 · icon circles, closing panel",
    className: "bg-surface-accent",
  },
  {
    name: "surface-subtle",
    note: "neutral-50 #F5F6FA · light sections",
    className: "bg-surface-subtle",
  },
  {
    name: "muted-foreground",
    note: "neutral-600 · secondary text",
    className: "bg-muted-foreground",
  },
  { name: "border", note: "neutral-200 · hairlines", className: "bg-border" },
] as const

const typeScale = [
  {
    token: "text-display",
    size: "36 → 60px",
    sample: "Strategic communication, measured.",
  },
  {
    token: "text-h1",
    size: "32 → 48px",
    sample: "Communication services, from research to results",
  },
  {
    token: "text-h2",
    size: "26 → 36px",
    sample: "Media, research, digital and production",
  },
  {
    token: "text-h3",
    size: "18 → 20px",
    sample: "Media Relations & Strategic Content",
  },
  {
    token: "text-h4",
    size: "18px",
    sample: "Opinion polls and public perception research",
  },
] as const

const features = [
  {
    icon: SearchVisualIcon,
    title: "Strategy backed by research",
    text: "Every plan starts with a situation assessment and audience insight.",
  },
  {
    icon: UserGroupIcon,
    title: "Content and placement together",
    text: "We write the release, produce the film and buy the media space.",
  },
  {
    icon: Briefcase01Icon,
    title: "Experience across sectors",
    text: "Defence, education, consumer goods and property.",
  },
] as const

export default function Styleguide() {
  return (
    <main>
      <Section aria-labelledby="sg-title" spacing="compact">
        <div className="flex flex-col gap-6">
          <Logo className="h-10 self-start" />
          <h1 id="sg-title" className="text-h1">
            Style guide (v2)
          </h1>
          <p className="max-w-prose text-lead text-muted-foreground">
            Colours, type and controls for the redesign. General Sans for
            headings, DM Sans for body text at 15px.
          </p>
        </div>
      </Section>

      <Section aria-labelledby="sg-colour" spacing="compact">
        <h2 id="sg-colour" className="mb-8 text-h2">
          Colour
        </h2>
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {swatches.map((s) => (
            <li key={s.name} className="flex flex-col gap-3">
              <span className={`h-20 rounded-lg border ${s.className}`} />
              <span className="text-sm font-medium">{s.name}</span>
              <span className="-mt-2 text-xs text-muted-foreground">
                {s.note}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="sg-type" spacing="compact">
        <h2 id="sg-type" className="mb-8 text-h2">
          Type
        </h2>
        <dl className="flex flex-col divide-y">
          {typeScale.map((t) => (
            <div
              key={t.token}
              className="grid gap-2 py-6 lg:grid-cols-12 lg:gap-8"
            >
              <dt className="text-sm text-muted-foreground lg:col-span-3">
                <span className="font-medium text-foreground">{t.token}</span>
                <br />
                {t.size}
              </dt>
              <dd className={`${t.token} lg:col-span-9`}>{t.sample}</dd>
            </div>
          ))}
          <div className="grid gap-2 py-6 lg:grid-cols-12 lg:gap-8">
            <dt className="text-sm text-muted-foreground lg:col-span-3">
              <span className="font-medium text-foreground">
                text-lead / base / sm
              </span>
              <br />
              17 / 15 / 14px
            </dt>
            <dd className="flex max-w-prose flex-col gap-4 lg:col-span-9">
              <p className="text-lead">
                Media Consultants Limited is a Kampala media, public relations
                and digital agency.
              </p>
              <p>
                We help government institutions, schools and growing brands
                shape public perception, earn coverage and reach the right
                audiences through print, broadcast and digital channels.
              </p>
              <p className="text-sm text-muted-foreground">
                About · Services · Our work · Contact (nav at 14px)
              </p>
            </dd>
          </div>
        </dl>
      </Section>

      <Section aria-labelledby="sg-buttons" spacing="compact">
        <h2 id="sg-buttons" className="mb-8 text-h2">
          Buttons and cards on light
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href="/contact" size="lg" variant="cta">
            Request a consultation
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              data-icon="inline-end"
              aria-hidden="true"
            />
          </ButtonLink>
          <ButtonLink href="/services" size="lg" variant="outline">
            Explore our services
          </ButtonLink>
          <ButtonLink href="/contact">Default size</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Secondary
          </ButtonLink>
          <ButtonLink href="/contact" variant="link">
            Text link
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              data-icon="inline-end"
              aria-hidden="true"
            />
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <li
              key={p.slug}
              className="flex flex-col gap-4 rounded-lg border bg-card p-6"
            >
              <span className="grid size-11 place-items-center rounded-md border text-primary">
                <PillarIcon name={p.icon} className="size-5" />
              </span>
              <h3 className="text-h3">{p.short}</h3>
              <p className="text-muted-foreground">{p.tagline}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="subtle" aria-labelledby="sg-subtle" spacing="compact">
        <h2 id="sg-subtle" className="mb-3 text-h2">
          The light section ground
        </h2>
        <p className="max-w-prose text-muted-foreground">
          neutral-50 (#F5F6FA), a cool grey taken from the reference. It
          alternates with white; navy and peach are the two accent grounds.
        </p>
      </Section>

      <Section tone="inverse" aria-labelledby="sg-inverse">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <span aria-hidden="true" className="h-0.5 w-10 bg-brand-accent" />
            <h2 id="sg-inverse" className="text-h2">
              Media practice and technology, with research behind every plan
            </h2>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" variant="cta">
                Request a consultation
              </ButtonLink>
              <ButtonLink href="/services" size="lg" variant="inverse-outline">
                Our services
              </ButtonLink>
            </div>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
            {features.map((f) => (
              <li key={f.title} className="flex flex-col gap-3">
                <HugeiconsIcon
                  icon={f.icon}
                  className="size-6 text-brand-accent"
                  aria-hidden="true"
                />
                <h3 className="text-h3">{f.title}</h3>
                <p className="text-surface-inverse-foreground/75">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <FooterCta
        id="sg-raised"
        title="Talk to us about your next campaign"
        lead="FooterCta on peach. Every page ends with it except Contact."
      />
    </main>
  )
}
