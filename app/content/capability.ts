/**
 * The capability statement PDF (D41). `npm run capability` builds it from this
 * copy plus site.ts, company.ts and services.ts, so the PDF and the site never
 * disagree. Re-run it whenever any of those facts change, then commit the PDF.
 */

export const capabilityStatement = {
  /** Where the PDF is published. Keep in step with scripts/make-capability-statement.mjs. */
  href: "/downloads/mcl-capability-statement.pdf",
  downloadLabel: "Download capability statement",
  fileNote: "PDF, 2 pages",

  title: "Capability statement",
  intro:
    "Media Consultants Limited (MCL) is a full-service media consultancy and strategic communications firm headquartered in Kampala, Uganda. Built on journalism and modern information and communication technology, we work as an extension of our clients’ teams. Every engagement begins with a situation assessment, audience analysis and clear objectives.",
  headings: {
    glance: "At a glance",
    purpose: "Purpose, vision and mission",
    values: "Core values",
    services: "Practice areas",
    why: "Why MCL",
    process: "How we work",
    clients: "Clients by sector",
    media: "Media network",
    mediaLead:
      "We place work across Uganda’s leading media houses, including New Vision, Daily Monitor and The Observer, and national radio, television and digital news outlets.",
    team: "Management",
    contact: "Contact",
  },
  labels: {
    company: "Company",
    registration: "Registration no.",
    tin: "TIN",
    classification: "Classification",
    team: "Team",
    office: "Head office",
    phone: "Phone and WhatsApp",
    email: "Email",
    web: "Website",
    hours: "Hours",
  },
} as const
