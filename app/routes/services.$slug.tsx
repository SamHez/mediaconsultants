import { data } from "react-router"

import { CtaBand } from "~/components/blocks/cta-band"
import { FaqList } from "~/components/blocks/faq-list"
import { MediaNetworkStrip } from "~/components/blocks/media-network-strip"
import { ServiceDirectory } from "~/components/blocks/service-directory"
import { ServiceList } from "~/components/blocks/service-list"
import { PageHeader } from "~/components/shared/page-header"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos, pillarPhotos } from "~/content/images"
import { getPillar, pillars } from "~/content/services"
import { serviceByPillar } from "~/lib/contact-schema"
import { breadcrumbSchema, faqSchema, serviceSchema } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

import type { Route } from "./+types/services.$slug"

export function meta({ params }: Route.MetaArgs) {
  const pillar = getPillar(params.slug)
  if (!pillar) return [{ title: "Page not found | Media Consultants Limited" }]
  const path = `/services/${pillar.slug}`
  return buildMeta({
    title: pillar.seo.title,
    description: pillar.seo.description,
    path,
    jsonLd: [
      serviceSchema(pillar),
      faqSchema(pillar.faqs),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: pillar.title, path },
      ]),
    ],
  })
}

export default function ServicePillarPage({ params }: Route.ComponentProps) {
  const pillar = getPillar(params.slug)
  if (!pillar) throw data("Page not found", { status: 404 })

  const others = pillars.filter((p) => p.slug !== pillar.slug)

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: pillar.short, path: `/services/${pillar.slug}` },
        ]}
        eyebrow={pillar.short}
        title={pillar.title}
        lead={pillar.tagline}
        media={
          <ResponsiveImage
            {...photos[pillarPhotos[pillar.slug].photo]}
            alt={pillarPhotos[pillar.slug].alt}
            ratio="4/3"
            priority
          />
        }
      />
      <ServiceList
        id="what-we-do-title"
        title={`What ${pillar.short.toLowerCase()} covers`}
        services={pillar.services}
      />
      {pillar.slug === "media-relations" ? <MediaNetworkStrip /> : null}
      <FaqList id="faq-title" faqs={pillar.faqs} />
      <ServiceDirectory
        id="other-services-title"
        title="Other practice areas"
        pillars={others}
        compact
        tone="subtle"
      />
      <CtaBand
        id="cta-title"
        title={`Talk to us about ${pillar.short.toLowerCase()}`}
        lead="Tell us what you want to achieve and we will recommend where to start."
        primaryHref={`/contact?service=${serviceByPillar[pillar.slug]}`}
        primaryLabel="Request a consultation"
      />
    </>
  )
}
