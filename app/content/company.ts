/** About-page and home-page content. Source: MCL Profile-2026 and the Standard Profile. */

import type { IconName } from "~/content/icons"
import { site } from "~/content/site"

/** Heading for the process section, shared by Home, Services and About. */
export const processTitle = "How a project runs, in four steps"

export const process = [
  {
    title: "Discover and assess",
    description:
      "We audit your current visibility, your stakeholders and your communication objectives.",
  },
  {
    title: "Strategise and plan",
    description:
      "We build a communication roadmap, a messaging framework and a media plan around what we found.",
  },
  {
    title: "Create and execute",
    description:
      "Our writers, designers, filmmakers and ICT specialists produce and deploy the work.",
  },
  {
    title: "Monitor and optimise",
    description:
      "We track media coverage, audience response and campaign return, then refine the plan.",
  },
] as const

export const advantages: readonly {
  title: string
  icon: IconName
  description: string
}[] = [
  {
    title: "Media practice and ICT together",
    icon: "stack",
    description:
      "Journalism and media practice combined with modern ICT, so campaigns work across print, broadcast and web.",
  },
  {
    title: "Strategy backed by research",
    icon: "search-eye",
    description:
      "Every plan starts with a situation assessment and audience insight, not a guess.",
  },
  {
    title: "Experience across sectors",
    icon: "briefcase",
    description:
      "Defence missions, multi-campus schools, consumer brands and property firms.",
  },
  {
    title: "Content and placement together",
    icon: "team",
    description:
      "We write the release, produce the film and buy the media space, so you deal with one team.",
  },
] as const

export const purpose = {
  purpose:
    "To set the benchmark in Uganda's media industry by delivering superior communication services, lasting client partnerships and sustainable value.",
  vision:
    "A competitive, customer-centric Ugandan business landscape empowered by modern communication systems and digital technology.",
  mission:
    "To deliver results-oriented public relations, advertising and strategic marketing tailored to our clients' goals, serving as a trusted extension of every organisation we represent.",
} as const

export const values: readonly {
  title: string
  icon: IconName
  description: string
}[] = [
  {
    title: "Respect",
    icon: "hand-heart",
    description: "We treat every client, audience and partner with dignity.",
  },
  {
    title: "Creativity",
    icon: "lightbulb",
    description: "We grow through bold ideas and innovation.",
  },
  {
    title: "Integrity",
    icon: "shield-check",
    description: "We uphold honesty and sound business ethics.",
  },
  {
    title: "Excellence",
    icon: "award",
    description: "We keep our quality uncompromising in everything we deliver.",
  },
] as const

export const team = [
  { name: "James Kabengwa", title: "Managing Director" },
  { name: "Hasifah Naava", title: "Administrative Manager" },
  { name: "Steven Kisira", title: "ICT & Digital Systems Manager" },
  { name: "Mercy Nalugo", title: "Accounts & Financial Controller" },
] as const

/**
 * Clients by sector. Names come from the profiles. Publishing the Ministry of
 * Defence by name and showing any logos are still open (questions Q3 and Q4).
 */
export const clientSectors = [
  {
    sector: "Public Service and Defence",
    icon: "government",
    clients: [
      "Ministry of Defence (Somalia Mission and UPDF NAADS Task Force)",
    ],
    scope:
      "Strategic public relations, institutional documentation, media coordination and stakeholder reporting.",
  },
  {
    sector: "Consumer Goods and Manufacturing",
    icon: "shopping-bag",
    clients: ["Samona Products"],
    scope:
      "Packaging and label design, the Samona Magazine, promotional campaigns and brand visibility.",
  },
  {
    sector: "Real Estate and Property",
    icon: "building",
    clients: ["Jomayi Property Consultants"],
    scope:
      "Advertising campaigns, media placement, corporate profiling and market visibility.",
  },
  {
    sector: "Education",
    icon: "graduation",
    clients: [
      "Naalya Schools (Namugongo, Bweyogerere and Lugazi campuses)",
      "Namirembe Parents Primary School",
      "Progressive Secondary School Kitintale",
    ],
    scope:
      "Institutional branding, admissions campaigns, event photography and video, and media relations.",
  },
] as const

/** Splits "Naalya Schools (Namugongo, …)" into a name and a detail line. */
export function splitClient(client: string): { name: string; detail?: string } {
  const match = client.match(/^(.*?)\s*\((.*)\)$/)
  return match ? { name: match[1], detail: match[2] } : { name: client }
}

/**
 * Client logos for the Home strip, one per client named above. Files are made
 * from assets-src/partners by `pnpm images`. Showing them still depends on the
 * client's permission (open question Q4).
 */
export const partnerLogos: readonly { name: string; logo: string }[] = [
  {
    name: "Ministry of Defence",
    logo: "/images/partners/ministry-of-defence.webp",
  },
  { name: "Samona Products", logo: "/images/partners/samona-products.webp" },
  {
    name: "Jomayi Property Consultants",
    logo: "/images/partners/jomayi-property-consultants.webp",
  },
  { name: "Naalya Schools", logo: "/images/partners/naalya-schools.webp" },
  {
    name: "Namirembe Parents Primary School",
    logo: "/images/partners/namirembe-parents-primary-school.webp",
  },
  {
    name: "Progressive Secondary School Kitintale",
    logo: "/images/partners/progressive-secondary-school.webp",
  },
]

export const mediaHouses = [
  "New Vision",
  "Daily Monitor",
  "The Observer",
  "National radio",
  "Television",
  "Digital news",
] as const

/**
 * Short, checkable facts shown beside the "who we are" copy. Every value must
 * be true; no counters or invented figures.
 */
export const facts: readonly {
  icon: IconName
  value: string
  label: string
}[] = [
  {
    icon: "team",
    value: `${site.registration.teamSize} specialists`,
    label: "Media, research, creative and ICT",
  },
  {
    icon: "map-pin",
    value: "Kampala office",
    label: "Yiga Chambers, Old Kampala Road",
  },
]
