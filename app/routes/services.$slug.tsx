import { useLocation } from "react-router"

import { FaqList } from "~/components/blocks/faq-list"
import { FooterCta } from "~/components/blocks/footer-cta"
import { NotFound } from "~/components/blocks/not-found"
import { MediaNetworkStrip } from "~/components/blocks/media-network-strip"
import { ServiceCardGrid } from "~/components/blocks/service-card-grid"
import { ServiceList } from "~/components/blocks/service-list"
import { PageHeader } from "~/components/shared/page-header"
import { headerPhoto } from "~/content/images"
import { getPillar, pillarPage, pillars } from "~/content/services"
import { primaryCta } from "~/content/site"
import { serviceByPillar } from "~/lib/contact-schema"
import { breadcrumbSchema, faqSchema, serviceSchema } from "~/lib/schema"
import { buildMeta } from "~/lib/seo"

import type { Route } from "./+types/services.$slug"

/** The practice area for an address like /services/media-relations. */
function slugFrom(pathname: string) {
  return pathname.split("/").filter(Boolean).pop() ?? ""
}

export function meta({ location }: Route.MetaArgs) {
  const pillar = getPillar(slugFrom(location.pathname))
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

/** One practice area (layout after Flux, D35). Content from content/services.ts. */
export default function ServicePillarPage() {
  const pillar = getPillar(slugFrom(useLocation().pathname))
  // Only the four real addresses are routed here, so this is a type guard.
  if (!pillar) return <NotFound />

  const others = pillars.filter((p) => p.slug !== pillar.slug)
  const consultHref = `/contact?service=${serviceByPillar[pillar.slug]}`

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: pillar.short, path: `/services/${pillar.slug}` },
        ]}
        title={pillar.title}
        lead={pillar.tagline}
        photo={headerPhoto(pillar.slug)}
      />
      <ServiceList
        id="included-title"
        title={pillarPage.includedTitle}
        lead={pillar.summary}
        services={pillar.services}
        action={{ label: primaryCta.label, href: consultHref }}
      />
      {pillar.slug === "media-relations" ? <MediaNetworkStrip /> : null}
      <FaqList
        id="faq-title"
        faqs={pillar.faqs}
        title={pillarPage.faqTitle(pillar.short)}
        lead={pillarPage.faqLead}
        link={pillarPage.faqLink}
      />
      <ServiceCardGrid
        id="other-services-title"
        title={pillarPage.othersTitle}
        pillars={others}
        linkLabel={pillarPage.othersLinkLabel}
      />
      <FooterCta
        id="cta-title"
        title={pillarPage.ctaTitle(pillar.short)}
        lead={pillarPage.ctaLead}
        briefHref={consultHref}
      />
    </>
  )
}
