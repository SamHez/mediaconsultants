/**
 * Home page copy (layout after the Flux reference, D35). Facts come from MCL
 * Profile-2026 through site.ts, company.ts and services.ts; nothing here is a
 * figure that isn't true.
 */

import { site } from "~/content/site"

export const homeHero = {
  title: "Strategic communication.",
  /**
   * The orange second line cycles through these, one per practice area. The
   * first is the one screen readers and search engines get, so keep it first.
   */
  rotatingLines: [
    "Measurable impact.",
    "Coverage that counts.",
    "Reputations people trust.",
    "Brands that stand out.",
    "Events people remember.",
  ],
  lead: "We combine media practice with modern ICT to help government institutions, companies and growing brands across Uganda shape public perception and stay visible.",
  primary: { label: "Start a project", href: "/contact" },
  secondary: { label: "Our services", href: "/services" },
} as const

/**
 * The "who we are" section under the hero. Copy is drawn from the company
 * profile; the facts beside it come from `facts` in company.ts. The photo is
 * a strategy session and its alt text says only what is pictured.
 */
export const homeAbout = {
  eyebrow: "Who we are",
  title: "About Media Consultants",
  body: "We are a full-service media consultancy and communications firm in Kampala, built on journalism and modern ICT. We work as an extension of our clients’ teams across four practice areas: media relations, research and reputation, digital and branding, and production and events.",
  photoAlt:
    "Three colleagues leaning over a table of printed photographs and laptops, with a view of Kampala behind them",
  link: { label: "More about us", href: "/about" },
} as const

export const homeClients = {
  eyebrow: "Our clients",
  title: "Trusted by institutions and brands across Uganda",
} as const

export const homeServices = {
  eyebrow: "Our services",
  title: "Media, research, digital and production",
  cardLink: "Explore",
} as const

export const homeProcess = {
  eyebrow: "How we work",
  photoAlt:
    "Three colleagues leaning over a table of printed photographs and laptops, with a view of Kampala behind them",
} as const

export const homeWhy = {
  eyebrow: "Why MCL",
  title: "Why organisations work with us",
  lead: "One firm that writes, researches, designs, films and buys media.",
} as const

/**
 * General questions for the home page. DRAFT answers written from the company
 * profile; the client must approve them before launch (CHECKLIST, Phase 4).
 */
export const homeFaq = {
  eyebrow: "FAQs",
  title: "Questions clients ask",
  lead: "Can't find what you need? Call us or send a brief.",
  link: { label: "Contact us", href: "/contact" },
  items: [
    {
      question: "What does Media Consultants Limited do?",
      answer:
        "We are a Kampala media consultancy and communications firm. Our work covers four practice areas: media relations and strategic content; research, public opinion and reputation management; digital, web and creative branding; and production, events and stakeholder engagement.",
    },
    {
      question: "Which media do you place work with?",
      answer:
        "Uganda's leading print titles, including New Vision, Daily Monitor and The Observer, as well as national radio, television and digital news outlets.",
    },
    {
      question: "Who do you work with?",
      answer:
        "Clients in public service and defence, education, real estate and consumer manufacturing, including Samona Products, Jomayi Property Consultants and Naalya Schools.",
    },
    {
      question: "How does a project start?",
      answer:
        "With a conversation and an assessment of your current visibility, stakeholders and objectives. From there we build a plan, produce the work and track the results.",
    },
    {
      question: "Where are you based?",
      answer: `Our office is at ${site.address.full}. We are open ${site.hours[0].days}, ${site.hours[0].time}, and on Saturdays by appointment.`,
    },
  ],
}

export const homeCta = {
  title: "Start with a short brief",
  lead: "Public relations, media campaigns, research and digital work, planned around your organisation. Tell us what you want to achieve.",
} as const
