import { site } from "~/content/site"
import type { ServicePillar } from "~/content/services"
import { withLogoVersion } from "~/lib/asset-version"
import { absoluteUrl } from "~/lib/url"

const context = "https://schema.org"

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressCountry: site.address.countryCode,
  }
}

/** The site itself, so search engines can tie every page to one publisher. */
export function websiteSchema() {
  return {
    "@context": context,
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-UG",
    publisher: { "@id": `${site.url}/#organization` },
  }
}

type PageKind = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage"

/** Says what kind of page this is, and ties it to the site and organisation. */
export function webPageSchema(page: {
  kind: PageKind
  path: string
  name: string
  description: string
}) {
  const url = absoluteUrl(page.path)
  return {
    "@context": context,
    "@type": page.kind,
    "@id": `${url}#webpage`,
    url,
    name: page.name,
    description: page.description,
    inLanguage: "en-UG",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
  }
}

export function organizationSchema() {
  return {
    "@context": context,
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: absoluteUrl(withLogoVersion("/images/logo/logo.webp")),
    email: site.email,
    telephone: site.phone.tel,
    slogan: site.tagline,
    address: postalAddress(),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: site.phone.tel,
      email: site.email,
      areaServed: site.address.countryCode,
      availableLanguage: "English",
    },
    ...(site.socials.length > 0
      ? { sameAs: site.socials.map((s) => s.href) }
      : {}),
  }
}

/** Local business details. Used on Home and Contact. */
export function localBusinessSchema() {
  return {
    "@context": context,
    "@type": "ProfessionalService",
    "@id": `${site.url}/#localbusiness`,
    name: site.name,
    url: site.url,
    description: site.description,
    email: site.email,
    telephone: site.phone.tel,
    image: absoluteUrl("/og/default.png"),
    address: postalAddress(),
    areaServed: { "@type": "Country", name: "Uganda" },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:30",
      },
    ],
    parentOrganization: { "@id": `${site.url}/#organization` },
  }
}

export function serviceSchema(pillar: ServicePillar) {
  return {
    "@context": context,
    "@type": "Service",
    name: pillar.title,
    description: pillar.tagline,
    url: absoluteUrl(`/services/${pillar.slug}`),
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "Uganda" },
    serviceType: pillar.short,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: pillar.title,
      itemListElement: pillar.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.description,
        },
      })),
    },
  }
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": context,
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": context,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

/** An Insights post. */
export function articleSchema(post: {
  slug: string
  title: string
  description: string
  date: string
  author: string
  image: string
}) {
  return {
    "@context": context,
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-UG",
    image: [absoluteUrl(post.image)],
    url: absoluteUrl(`/insights/${post.slug}`),
    author:
      post.author === site.name
        ? { "@id": `${site.url}/#organization` }
        : { "@type": "Person", name: post.author },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: absoluteUrl(`/insights/${post.slug}`),
  }
}
