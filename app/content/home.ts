/**
 * Home page copy (layout after the Flux reference, D35). Facts come from MCL
 * Profile-2026 through site.ts, company.ts and services.ts; nothing here is a
 * figure that isn't true.
 */

import { site } from "~/content/site"

export const homeHero = {
  title: "Strategic communication.",
  /**
   * The orange second line cycles through these: the client's headline, then
   * the four practice areas by name. The first is the one screen readers and
   * search engines get, so keep it first.
   */
  rotatingLines: [
    "Measurable impact.",
    "Media relations.",
    "Research and reputation.",
    "Digital and branding.",
    "Production and events.",
  ],
  lead: "Media Consultants Limited is a Ugandan media, public relations and digital communications agency. We combine traditional media practice with modern ICT to help government institutions, companies and brands shape public perception and stay visible.",
  primary: { label: "Start a project", href: "/contact" },
  secondary: { label: "Explore our services", href: "/services" },
} as const

/**
 * The "who we are" section under the hero. Copy is drawn from the company
 * profile; the facts beside it come from `facts` in company.ts. The photo is
 * a strategy session and its alt text says only what is pictured.
 */
export const homeAbout = {
  eyebrow: "Who we are",
  title: "About Media Consultants",
  body: "Media Consultants Limited (MCL) is a full-service media consultancy and strategic communications firm headquartered in Kampala, Uganda. Built on journalism and modern information and communication technology (ICT), we work as an extension of our clients’ teams.",
  photoAlt:
    "Three colleagues leaning over a table of printed photographs and laptops, with a view of Kampala behind them",
  link: { label: "More about us", href: "/about" },
} as const

export const homeClients = {
  eyebrow: "Our clients",
  title: "Our clientele and sector experience",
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
  eyebrow: "Our advantage",
  title: "Why choose MCL",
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
