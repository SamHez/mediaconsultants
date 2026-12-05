/**
 * Copy for the About and Our work pages (layout after Flux, D35). Facts come
 * from MCL Profile-2026 through company.ts and site.ts. TITLE A media consultancy built on journalism and ICT
 */

import type { IconName } from "~/content/icons"
import { purpose } from "~/content/company"
import { site } from "~/content/site"

export const aboutPage = {
  header: {
    eyebrow: "About MCL",
    title: "Who We Are",
    lead: "A Kampala firm for public relations, advertising and strategic communication, built on media practice and modern ICT.",
  },
  overview: {
    eyebrow: "Who we are",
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
  },
  team: {
    title: "Our management team",
    lead: `A management team with media, ICT and financial expertise, supported by ${site.registration.teamSize} specialists across our Kampala office and field operations.`,
  },
  processPhotoAlt:
    "Three colleagues leaning over a table of printed photographs and laptops, with a view of Kampala behind them",
} as const

export const workPage = {
  header: {
    eyebrow: "Our work",
    title: "Sector Experience & Clientele",
    lead: "We work with institutions in government, defence, education, real estate and consumer manufacturing.",
  },
  clients: {
    title: "Clients by sector",
  },
} as const
