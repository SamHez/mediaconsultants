# Home `/`

**Job of the page:** in under 10 seconds, show who MCL is, what it does and who trusts it, then get the visitor to request a consultation or explore a service.

## SEO

| Field | Value |
|---|---|
| Title | `Media Consultants Limited | PR & Media Agency in Kampala` |
| Description | `Kampala-based PR, media buying, research and digital agency. We help government institutions, schools and brands across Uganda get seen and trusted.` |
| H1 | Strategic communication. Measurable impact. |
| Schema | Organization (from root), ProfessionalService |
| OG image | `/og/home.png` |

## Sections (layout after Flux, D35)

Copy lives in `app/content/home.ts`; facts and lists in `content/company.ts`, `content/services.ts` and `content/site.ts`.

| # | Section | Block | Ground | Content |
|---|---|---|---|---|
| 1 | Hero | `HomeHero` | navy band | H1 "Strategic communication. / Measurable impact.", one line, "Start a project" and "Our services". Three cards across the band's edge: press photo, "4 practice areas" with links, "Placements in New Vision, Daily Monitor, The Observer". |
| 2 | Trusted by | `ClientMarquee` | white | Client names scrolling. |
| 3 | Services | `ServiceBento` | subtle | Centred "Four practice areas, one accountable team", then wide, half, half, wide cards with photos. |
| 4 | How we work | `ProcessSteps` | white | Heading, lead, four numbered steps beside the strategy-session photo. |
| 5 | Why MCL | `WhyMcl` | navy | Centred heading, the four advantages as cards, three true figures. |
| 6 | FAQ | `FaqList` | white | Five general questions (draft answers from the profile, client approval needed). Also emitted as FAQPage JSON-LD. |
| 7 | Contact | `FooterCta` | rounded navy panel | "Ready to make your message count?", main button, WhatsApp, phone. |

Testimonials and Insights stay out until real quotes and posts exist.

The hero photo is the LCP element: it loads eagerly at high priority and nothing animates in.
