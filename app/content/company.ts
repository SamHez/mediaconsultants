/** About-page and home-page content. Source: MCL Profile-2026 and the Standard Profile. */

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

export const advantages = [
  {
    title: "Media and ICT under one roof",
    description:
      "Most agencies treat PR and technology separately. We combine experienced journalism and media practice with modern ICT, so campaigns work across print, broadcast and web.",
  },
  {
    title: "Strategy backed by research",
    description:
      "Every plan starts with a situation assessment, public perception data and audience insight, so your message reaches the right people through the right channels.",
  },
  {
    title: "Experience across sectors",
    description:
      "We have worked with defence missions, multi-campus schools, consumer goods makers and property companies, and we understand complex stakeholder environments.",
  },
  {
    title: "One accountable team",
    description:
      "From writing the press release and designing the label to filming the documentary and buying national media space, you deal with one team.",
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

export const values = [
  {
    title: "Respect",
    description: "We treat every client, audience and partner with dignity.",
  },
  {
    title: "Creativity",
    description: "We grow through bold ideas and innovation.",
  },
  {
    title: "Integrity",
    description: "We uphold honesty and sound business ethics.",
  },
  {
    title: "Excellence",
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
    sector: "Public service and defence",
    clients: [
      "Ministry of Defence (Somalia Mission and UPDF NAADS Task Force)",
    ],
    scope:
      "Strategic public relations, institutional documentation, media coordination and stakeholder reporting.",
  },
  {
    sector: "Consumer goods and manufacturing",
    clients: ["Samona Products"],
    scope:
      "Packaging and label design, the Samona Magazine, promotional campaigns and brand visibility.",
  },
  {
    sector: "Real estate and property",
    clients: ["Jomayi Property Consultants"],
    scope:
      "Advertising campaigns, media placement, corporate profiling and market visibility.",
  },
  {
    sector: "Education",
    clients: [
      "Naalya Schools (Namugongo, Bweyogerere and Lugazi campuses)",
      "Namirembe Parents Primary School",
      "Progressive Secondary School Kitintale",
    ],
    scope:
      "Institutional branding, admissions campaigns, event photography and video, and media relations.",
  },
] as const

export const mediaHouses = [
  "New Vision",
  "Daily Monitor",
  "The Observer",
  "National radio",
  "Television",
  "Digital news",
] as const
