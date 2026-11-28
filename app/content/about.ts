/**
 * Copy for the About and Our work pages (layout after Flux, D35). Facts come
 * from MCL Profile-2026 through company.ts and site.ts.
 */

import type { IconName } from "~/content/icons"
import { purpose } from "~/content/company"
import { site } from "~/content/site"

export const aboutPage = {
  header: {
    title: "A media consultancy built on journalism and ICT",
    lead: "Media Consultants Limited is a Kampala firm for public relations, advertising and strategic communication. Our team combines media practice with modern information and communication technology.",
  },
  overview: {
    title: "We start with the situation and the audience",
    body: "We begin with a situation assessment, audience analysis and clear business objectives. Whether we are managing an institution’s reputation, buying space across Uganda’s leading print and broadcast networks or building a digital platform, we aim for communication that reaches the right audiences and produces results you can verify.",
    photoAlt:
      "Three colleagues going through printed charts and a laptop at a meeting table",
  },
  purpose: {
    title: "Purpose, vision and mission",
    items: [
      { title: "Purpose", icon: "flag", description: purpose.purpose },
      { title: "Vision", icon: "eye", description: purpose.vision },
      { title: "Mission", icon: "compass", description: purpose.mission },
    ] satisfies { title: string; icon: IconName; description: string }[],
  },
  values: {
    title: "How we behave with clients and audiences",
    lead: "Four values that shape every engagement.",
  },
  team: {
    title: "Our management team",
    lead: `A management team with media, ICT and financial expertise, supported by ${site.registration.teamSize} specialists across our Kampala office and field operations.`,
  },
  processLead:
    "Every engagement follows the same four steps, whichever practice areas it uses.",
  processPhotoAlt:
    "Three colleagues leaning over a table of printed photographs and laptops, with a view of Kampala behind them",
  cta: {
    title: "Talk to our team in Kampala",
    lead: "Tell us what you want to achieve and we will recommend where to start.",
  },
} as const

export const workPage = {
  header: {
    title: "Work for institutions and brands across Uganda",
    lead: "We work with organisations in public service, defence, education, real estate and consumer manufacturing.",
  },
  clients: {
    title: "Clients by sector",
    lead: "Who we have worked with, and what we did for them.",
  },
  cta: {
    title: "Have a project like these?",
    lead: "Tell us about your goals and we will outline how we would approach them.",
  },
} as const
