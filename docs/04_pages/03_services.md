# Services `/services` and the 4 pillar pages

## Services index `/services`

**Job of the page:** show the full scope at a glance and send each visitor to the right pillar.

| Field | Value |
|---|---|
| Title | `Our Services | Media Consultants Limited` |
| Description | `PR, media buying, opinion polls, websites, branding, video production and events. Four integrated practice areas, from research to execution.` |
| H1 | Communication services, from research to results |
| Schema | BreadcrumbList |

Layout after Flux (D35). Copy in `servicesPage` in `app/content/services.ts`.

| # | Section | Block | Content |
|---|---|---|---|
| 1 | Page header | `PageHeader` | Photo header; H1 and a one-line lead. |
| 2 | Practice areas | `ServiceBento` `layout="stack"` | Centred "Choose a practice area", then all four pillars as wide cards with a photo, every service by name, and "Explore". |
| 3 | Process | `ProcessSteps` | The shared four steps beside a photo. |
| 4 | Call to action | `FooterCta` | "Not sure where to start?" Book a discovery call. |

## Pillar page template

All four pillar pages use the same structure. Only the content changes, and it comes from `app/content/services.ts`.

Layout after Flux (D35). Shared copy in `pillarPage` in `app/content/services.ts`.

| # | Section | Block | Content |
|---|---|---|---|
| 1 | Page header | `PageHeader` | Breadcrumbs (Home › Services › Pillar), H1 = pillar title, lead = pillar tagline, photo |
| 2 | What's included | `ServiceList` | Heading, pillar summary and "Request a consultation" (to `/contact?service=<slug>`) on the left; every service as a card on the right |
| 3 | Media network | `MediaNetworkStrip` | Media Relations page only |
| 4 | Related work | `CaseStudyGrid` | Phase 2, once case studies exist. Left out until then. |
| 5 | FAQ | `FaqList` | "Questions about <pillar>", a line and "Contact us"; 3–5 questions per pillar (drafts, client approval needed) |
| 6 | Other practice areas | `ServiceCardGrid` | The other three pillars as compact photo cards |
| 7 | Call to action | `FooterCta` | "Talk to us about <pillar>"; the main button links to `/contact?service=<slug>`, which preselects the form dropdown |

Schema: `Service` (name, description, provider = MCL, areaServed = Uganda) and `BreadcrumbList`.

## The pillars

### `/services/media-relations`: Media Relations & Strategic Content

- **Tagline:** Building authoritative visibility through compelling storytelling and strategic media placement.
- **Title:** `Media Relations & Media Buying | Media Consultants Limited`
- **Description:** `Media buying, press releases, features and media monitoring across New Vision, Daily Monitor, The Observer, radio, TV and digital in Uganda.`
- **Services:** Media placement & media buying · News writing & press releases · Features & thought leadership · Media strategy & advisory · Corporate profiling · Media monitoring & analysis

### `/services/research-reputation`: Research, Public Opinion & Reputation Management

- **Tagline:** Data-driven audience intelligence to inform policy, protect trust and guide stakeholder engagement.
- **Title:** `Opinion Polls & Reputation Management | Media Consultants Limited`
- **Description:** `Public opinion polls, audience surveys, research reporting and crisis communication for institutions and brands in Uganda.`
- **Services:** Opinion polls & public perception research · Audience & customer surveys · Research analysis & executive reporting · Reputation & issues management · Public relations support

### `/services/digital-branding`: Digital, Web & Creative Branding

- **Tagline:** Modern digital infrastructure and distinctive visual identities that stand out in competitive markets.
- **Title:** `Website Design & Branding | Media Consultants Limited`
- **Description:** `Website design and management, social media, packaging and brand identity design for organisations in Kampala and across Uganda.`
- **Services:** Website design & development · Website management & editorial maintenance · Social media & digital communications · Creative design, packaging & branding

### `/services/production-events`: Production, Events & Stakeholder Engagement

- **Tagline:** High-definition visual storytelling and seamless event execution that connect organisations with people.
- **Title:** `Video Production & Events | Media Consultants Limited`
- **Description:** `Corporate documentaries, photography, workshops, launches, rapporteur services and brand activations in Uganda.`
- **Services:** Corporate documentaries & video/audio production · Digital photography · Workshops, launches & event management · Professional rapporteur services · Promotions & brand activations

The full service descriptions are in [MCL Profile-2026.docx](../00_context_and_content/MCL%20Profile-2026.docx), Section 03. Copy them into `services.ts` and edit them per the [writing rules](../03_design-system/01_principles.md#writing).
