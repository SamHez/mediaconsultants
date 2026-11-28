/**
 * Case studies for /work/<slug> (spec: docs/04_pages/04_work.md, D40).
 *
 * What we delivered comes from the two profiles in docs/00_context_and_content.
 * The brief, the approach and the results do not appear in either profile, so
 * they stay empty until the client supplies them (open question Q7). Never
 * fill them in from guesswork: results must be verified figures or outcomes
 * the client has signed off.
 *
 * No `~/` runtime imports: routes.ts and site-routes.ts load this file.
 */

import type { IconName } from "./icons"
import type { PillarSlug } from "./services"

export type CaseStudy = {
  slug: string
  client: string
  sector: string
  icon: IconName
  /** The practice areas the work used, for badges and related links. */
  pillars: PillarSlug[]
  /** One line for the card and the page header. */
  summary: string
  /** The brief: what the client needed. From the client (Q7). */
  challenge?: string
  /** How we approached it. From the client (Q7). */
  strategy?: string
  /** What we delivered. */
  execution: string[]
  /** Verified results only. From the client (Q7). */
  impact?: string[]
  seo: { title: string; description: string }
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "samona-products",
    client: "Samona Products",
    sector: "Consumer Goods and Manufacturing",
    icon: "shopping-bag",
    pillars: ["digital-branding", "media-relations", "production-events"],
    summary:
      "Packaging and labels, a corporate magazine and promotional campaigns for a consumer goods manufacturer.",
    execution: [
      "Product packaging and label design",
      "Samona Magazine, the company’s corporate magazine",
      "Brand profiling and product literature",
      "Promotional campaigns",
      "Brand visibility support",
    ],
    seo: {
      title: "Samona Products case study | Media Consultants Limited",
      description:
        "Packaging and label design, the Samona Magazine and promotional campaigns for Samona Products, by Media Consultants Limited in Kampala.",
    },
  },
  {
    slug: "naalya-schools",
    client: "Naalya Schools",
    sector: "Education",
    icon: "graduation",
    pillars: ["digital-branding", "production-events", "media-relations"],
    summary:
      "Branding, admissions campaigns, photography and video, and media relations across three school campuses.",
    execution: [
      "Institutional branding for the Namugongo, Bweyogerere and Lugazi campuses",
      "Admissions campaigns",
      "Event photography and video",
      "Media relations",
    ],
    seo: {
      title: "Naalya Schools case study | Media Consultants Limited",
      description:
        "Institutional branding, admissions campaigns, event photography and media relations for Naalya Schools' Namugongo, Bweyogerere and Lugazi campuses.",
    },
  },
  {
    slug: "jomayi-property-consultants",
    client: "Jomayi Property Consultants",
    sector: "Real Estate and Property",
    icon: "building",
    pillars: ["media-relations"],
    summary:
      "Advertising campaigns, media placement and corporate profiling for a real estate firm.",
    execution: [
      "Advertising campaigns",
      "Media placement",
      "Corporate profiling",
      "Real estate marketing and brand positioning",
      "Market visibility support",
    ],
    seo: {
      title:
        "Jomayi Property Consultants case study | Media Consultants Limited",
      description:
        "Advertising campaigns, media placement and corporate profiling for Jomayi Property Consultants, by Media Consultants Limited in Kampala.",
    },
  },
]

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug)
}

/** Copy for the case study cards and pages. */
export const caseStudyCopy = {
  gridTitle: "Selected work",
  gridLead: "A closer look at what we delivered for some of our clients.",
  cardLink: "Read the case study",
  facts: { client: "Client", sector: "Sector", services: "Services" },
  sections: {
    challenge: "The brief",
    strategy: "Our approach",
    execution: "What we delivered",
    impact: "Results",
  },
  relatedTitle: "Services used on this project",
  relatedLinkLabel: "Explore",
  ctaTitle: "Have a project like this?",
  ctaLead:
    "Tell us about your goals and we will outline how we would approach them.",
} as const
