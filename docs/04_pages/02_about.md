# About us `/about`

**Job of the page:** build trust with institutional buyers by showing who MCL is, what it stands for, who leads it, and that it's properly registered.

## SEO

| Field | Value |
|---|---|
| Title | `About Us | Media Consultants Limited` |
| Description | `Media Consultants Limited is a Kampala communications firm built on journalism and ICT. Meet our leadership and see our values and credentials.` |
| H1 | A strategic extension of your communications team |
| Schema | Organization, BreadcrumbList |
| OG image | `/og/about.png` |

## Sections

Layout after Flux (D35). Copy in `app/content/about.ts`; lists in `content/company.ts`.

| # | Section | Block | Ground | Content |
|---|---|---|---|---|
| 1 | Page header | `PageHeader` | photo | H1 as above. Lead: a full-service media consultancy and strategic communications firm in Kampala, built on journalism and modern ICT. |
| 2 | Overview | `IntroSplit` | white | The agency overview from the 2026 profile, rewritten for the web. Photo of a team at work, `rounded-2xl`. |
| 3 | Purpose, vision and mission | `FeatureSection` | subtle | Three cards with icons; 2026 profile wording (decision D3). |
| 4 | Values | `FeatureSection` | navy | Four raised cards: Respect, Creativity, Integrity, Excellence (one line each). |
| 5 | Leadership | `TeamGrid` | white | See below |
| 6 | How we work | `ProcessSteps` | subtle | Same four steps as Home, beside a photo. |
| 7 | Credentials | `CredentialsPanel` | white | Legal name, registration number, TIN, classification, team capacity, head office, in a card. A "Download capability statement" button links to the PDF (D41). |
| 8 | Call to action | `FooterCta` | rounded navy panel | "Work with a team that answers for results." |

## Leadership

From the Standard Profile. Show names and titles. Emails are shown only if Q5 says yes.

| Name | Title |
|---|---|
| James Kabengwa | Managing Director |
| Hasifah Naava | Administrative Manager |
| Steven Kisira | ICT & Digital Systems Manager |
| Mercy Nalugo | Accounts & Financial Controller |

Until headshots arrive (Q9), each person is a name-and-title card with a magenta rule and no photo box (D31). The line beside the heading says they are supported by 13 specialists across the Kampala office and field operations.
