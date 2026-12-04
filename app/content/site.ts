/**
 * Company facts and navigation. This is the single source for every place the
 * site shows contact details, so a change here updates the header, footer,
 * contact page and structured data together.
 */

export const site = {
  name: "Media Consultants Limited",
  shortName: "MCL",
  url: "https://mediaconsultants.co.ug",
  tagline: "Inform. Engage. Transform.",
  /** The second half of the client's full tagline, shown under the short one. */
  taglineSupport:
    "Your strategic partner in media, public relations and digital innovation.",
  description:
    "Media, public relations and digital communications agency in Kampala, Uganda.",
  locale: "en_UG",

  email: "info@mediaconsultants.co.ug",
  phone: {
    display: "+256 703 641 137",
    tel: "+256703641137",
    whatsapp: "https://wa.me/256703641137",
  },
  address: {
    street: "Plot 20, Old Kampala Road, Yiga Chambers",
    city: "Kampala",
    country: "Uganda",
    countryCode: "UG",
    full: "Plot 20, Old Kampala Road, Yiga Chambers, Kampala, Uganda",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Yiga+Chambers+Plot+20+Old+Kampala+Road+Kampala",
  },
  hours: [
    { days: "Monday to Friday", time: "8:00 AM to 5:30 PM EAT" },
    { days: "Saturday", time: "By appointment" },
  ],
  registration: {
    legalName: "Media Consultants Limited",
    companyNumber: "159 119",
    tin: "1002767387",
    classification:
      "Media Consultancy, Public Relations, Advertising & ICT Solutions",
    teamSize: 13,
  },
  // Add profile URLs once the client supplies them (open question Q10).
  socials: [] as { name: string; href: string }[],
} as const

export type NavLink = { label: string; href: string }

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
]

export const footerCompanyLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
]

/** The site's main action, used in the header, mobile menu and footer. */
export const primaryCta: NavLink = {
  label: "Request a consultation",
  href: "/contact",
}

/** Copy for the header's Services menu. */
export const servicesMenu = {
  blurb: "Media, research, digital and production work.",
  allLabel: "All services",
} as const

/** The three ways to reach us in the contact block above the footer. */
export const contactPrompts = {
  brief: "Send a brief",
  call: "Call us",
  whatsapp: "WhatsApp",
  whatsappValue: "Chat with our team",
} as const

/**
 * The closing call to action at the foot of every page. Button labels follow
 * the client's document. FooterCta falls back to this, so a page only passes a
 * title when it has a more specific one.
 */
export const closingCta = {
  title: "Partner with Media Consultants Limited",
  lead: "For public relations, media campaigns, research and digital work planned around your organisation.",
  primaryLabel: "Request a proposal",
  secondaryLabel: "Schedule a discovery call",
} as const
