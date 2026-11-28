/**
 * The four practice areas. Source: MCL Profile-2026, Section 03.
 *
 * The service lists come straight from the profile. The FAQ answers are drafts
 * written from the same profile and still need client approval before launch
 * (see docs/CHECKLIST.md, Phase 4).
 */

export type PillarSlug =
  | "media-relations"
  | "research-reputation"
  | "digital-branding"
  | "production-events"

export type PillarIcon = "newspaper" | "survey" | "computer" | "movie"

export type Service = { name: string; description: string }

export type ServicePillar = {
  slug: PillarSlug
  title: string
  /** Short name used in menus and cards. */
  short: string
  icon: PillarIcon
  /** One line for menus and the directory. */
  summary: string
  /** Lead paragraph on the pillar page. */
  tagline: string
  services: Service[]
  faqs: { question: string; answer: string }[]
  seo: { title: string; description: string }
}

export const pillars: ServicePillar[] = [
  {
    slug: "media-relations",
    title: "Media Relations & Strategic Content",
    short: "Media relations",
    icon: "newspaper",
    summary:
      "Visibility through strong storytelling and carefully placed media.",
    tagline:
      "Building authoritative visibility through compelling storytelling and strategic media placement.",
    services: [
      {
        name: "Media placement and media buying",
        description:
          "Planning, negotiation and placement of adverts, supplements and official announcements in print (New Vision, Daily Monitor, The Observer), radio, television and digital platforms.",
      },
      {
        name: "News writing and press releases",
        description:
          "Editorial-quality press releases, media advisories, official statements and backgrounders, written and distributed so newsrooms take notice.",
      },
      {
        name: "Features and thought leadership",
        description:
          "In-depth features, executive opinion pieces and columns that establish your leadership voice in your industry.",
      },
      {
        name: "Media strategy and advisory",
        description:
          "Communication audits, key message architecture, audience mapping and channel recommendations built around your goals.",
      },
      {
        name: "Corporate profiling",
        description:
          "Institutional profiles and milestone publications, written and designed for print, audio, video and digital.",
      },
      {
        name: "Media monitoring and analysis",
        description:
          "Continuous tracking of press, broadcast and online coverage, with sentiment and share-of-voice reporting you can act on.",
      },
    ],
    faqs: [
      {
        question: "Which media houses do you place adverts and stories with?",
        answer:
          "We work with Uganda's leading print titles, including New Vision, Daily Monitor and The Observer, as well as national radio, television and digital news outlets. We recommend the mix after an audience and budget review.",
      },
      {
        question: "Can you handle both the writing and the placement?",
        answer:
          "Yes. We write the release, advert or feature, agree it with you, and then negotiate and book the placement, so one team is accountable from draft to publication.",
      },
      {
        question: "How do you report on coverage?",
        answer:
          "We track press, broadcast and online coverage continuously and report on sentiment and share of voice, so you can see what the coverage is doing for you.",
      },
    ],
    seo: {
      title: "Media Relations & Media Buying | Media Consultants Limited",
      description:
        "Media buying, press releases, features and media monitoring across New Vision, Daily Monitor, The Observer, radio, TV and digital in Uganda.",
    },
  },
  {
    slug: "research-reputation",
    title: "Research, Public Opinion & Reputation Management",
    short: "Research and reputation",
    icon: "survey",
    summary: "Audience research that informs decisions and protects trust.",
    tagline:
      "Data-driven audience intelligence to inform policy, protect trust and guide stakeholder engagement.",
    services: [
      {
        name: "Opinion polls and public perception research",
        description:
          "Scientifically designed public opinion polls that measure how institutions, policies, campaigns and brands are perceived.",
      },
      {
        name: "Audience and customer surveys",
        description:
          "Quantitative and qualitative surveys that test stakeholder awareness and satisfaction, and find the gaps in your communication.",
      },
      {
        name: "Research analysis and executive reporting",
        description:
          "Clear, decision-ready reports and boardroom presentations that turn raw data into an action plan.",
      },
      {
        name: "Reputation and issues management",
        description:
          "Risk mitigation, crisis communication planning, stakeholder mapping and rapid-response messaging for sensitive moments.",
      },
      {
        name: "Public relations support",
        description:
          "Sustained relationship-building programmes that build public trust, institutional credibility and community goodwill.",
      },
    ],
    faqs: [
      {
        question: "What does an opinion poll involve?",
        answer:
          "We design the poll scientifically, coordinate the fieldwork, analyse the results and present them in a clear, decision-ready report.",
      },
      {
        question: "Can you help if a crisis has already started?",
        answer:
          "Yes. We can map your stakeholders and prepare rapid-response messaging for sensitive moments. We also plan for crises in advance so your team is ready.",
      },
      {
        question: "What do we receive at the end of a research project?",
        answer:
          "A clear, decision-ready report and a boardroom presentation that turn the raw data into a plan of action.",
      },
    ],
    seo: {
      title:
        "Opinion Polls & Reputation Management | Media Consultants Limited",
      description:
        "Public opinion polls, audience surveys, research reporting and crisis communication for institutions and brands in Uganda.",
    },
  },
  {
    slug: "digital-branding",
    title: "Digital, Web & Creative Branding",
    short: "Digital and branding",
    icon: "computer",
    summary: "Websites, social media and visual identities that stand out.",
    tagline:
      "Modern digital infrastructure and distinctive visual identities that stand out in competitive markets.",
    services: [
      {
        name: "Website design and development",
        description:
          "Custom, responsive and easy-to-use websites with clear information architecture, speed and a credible brand presence.",
      },
      {
        name: "Website management and editorial maintenance",
        description:
          "Ongoing content updates, newsroom publishing, technical maintenance and security administration.",
      },
      {
        name: "Social media and digital communications",
        description:
          "Social media strategy, content calendars, copywriting, community engagement and targeted digital campaigns.",
      },
      {
        name: "Creative design, packaging and branding",
        description:
          "Graphic design, product labels and packaging, corporate identity systems, brochures and campaign artwork.",
      },
    ],
    faqs: [
      {
        question: "Do you maintain websites after they launch?",
        answer:
          "Yes. We offer ongoing updates, news publishing, technical maintenance and security administration, so the site stays current.",
      },
      {
        question: "Can you design packaging as well as digital work?",
        answer:
          "Yes. Our design team handles product labels and packaging alongside brochures, identity systems and campaign artwork.",
      },
      {
        question: "Do you run social media accounts for clients?",
        answer:
          "Yes. Our social media service covers strategy, content calendars, copywriting, community engagement and targeted campaigns.",
      },
    ],
    seo: {
      title: "Website Design & Branding | Media Consultants Limited",
      description:
        "Website design and management, social media, packaging and brand identity design for organisations in Kampala and across Uganda.",
    },
  },
  {
    slug: "production-events",
    title: "Production, Events & Stakeholder Engagement",
    short: "Production and events",
    icon: "movie",
    summary:
      "Film, photography and events that connect organisations with people.",
    tagline:
      "High-definition visual storytelling and seamless event execution that connect organisations with people.",
    services: [
      {
        name: "Corporate documentaries and video and audio production",
        description:
          "Broadcast-quality documentary profiles, executive interviews, radio and TV commercials and other audiovisual storytelling.",
      },
      {
        name: "Digital photography",
        description:
          "Professional event, corporate, editorial and commercial product photography.",
      },
      {
        name: "Workshops, launches and event management",
        description:
          "Planning, coordination and media coverage for conferences, product launches, stakeholder forums and workshops.",
      },
      {
        name: "Professional rapporteur services",
        description:
          "Accurate records of conference proceedings, policy dialogues and key resolutions, with a full post-event report.",
      },
      {
        name: "Promotions and brand activations",
        description:
          "Promotional campaigns and experiential marketing that expand market reach and customer loyalty.",
      },
    ],
    faqs: [
      {
        question: "Can you cover an event from planning to media coverage?",
        answer:
          "Yes. We plan and run the event, invite and brief the media, photograph and film it, and report on the coverage afterwards.",
      },
      {
        question: "What is a rapporteur service?",
        answer:
          "A rapporteur records what is said and decided at a conference or policy dialogue, then produces an accurate written report of the proceedings and resolutions.",
      },
      {
        question: "What kinds of video and audio can you produce?",
        answer:
          "Corporate documentaries, executive interviews, and radio and TV commercials, alongside professional photography.",
      },
    ],
    seo: {
      title: "Video Production & Events | Media Consultants Limited",
      description:
        "Corporate documentaries, photography, workshops, launches, rapporteur services and brand activations in Uganda.",
    },
  },
]

export function getPillar(slug: string): ServicePillar | undefined {
  return pillars.find((p) => p.slug === slug)
}

/** Copy for the services index page (layout after Flux, D35). */
export const servicesPage = {
  header: {
    title: "Communication services, from research to results",
    lead: "Four integrated practice areas, from the first question to the final media placement.",
  },
  list: {
    title: "Choose a practice area",
    lead: "All four work from the same brief, with one team accountable for the result.",
    linkLabel: "Explore",
  },
  processLead:
    "However many practice areas a project uses, it follows the same four steps.",
  cta: {
    title: "Not sure where to start?",
    lead: "Book a discovery call and we will help you decide which services fit your goals.",
  },
} as const

/** Copy shared by the four practice-area pages. */
export const pillarPage = {
  includedTitle: "What's included",
  faqTitle: (short: string) => `Questions about ${short.toLowerCase()}`,
  faqLead: "Can't find your question? Ask us directly.",
  faqLink: { label: "Contact us", href: "/contact" },
  othersTitle: "Other practice areas",
  othersLinkLabel: "Explore",
  ctaTitle: (short: string) => `Talk to us about ${short.toLowerCase()}`,
  ctaLead:
    "Tell us what you want to achieve and we will recommend where to start.",
} as const
