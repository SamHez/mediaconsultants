# Our work & clients `/work`

**Job of the page:** prove the track record with real clients, grouped by sector.

## SEO

| Field | Value |
|---|---|
| Title | `Our Work & Clients | Media Consultants Limited` |
| Description | `Communication work for the Ministry of Defence, Samona Products, Jomayi Property Consultants, Naalya Schools and other clients across Uganda.` |
| H1 | Work for institutions and brands across Uganda |
| Schema | BreadcrumbList |

The Ministry of Defence is named, but its logo is never shown (D42).

## Sections (launch)

Layout after Flux (D35). Copy in `workPage` in `app/content/about.ts`.

| # | Section | Block | Content |
|---|---|---|---|
| 1 | Page header | `PageHeader` | Photo header; H1 and lead |
| 2 | Clients by sector | `SectorGrid` | Centred "Clients by sector", then one card per sector with its clients and scope of engagement (table below), two across, then the media-house names |
| 3 | Call to action | `FooterCta` | "Have a project like these?" |

| Sector | Clients | Scope |
|---|---|---|
| Public Service & Defence | Ministry of Defence (Somalia Mission & UPDF NAADS Task Force) | Strategic PR, institutional documentation, media coordination, stakeholder reporting |
| Consumer Goods & Manufacturing | Samona Products | Packaging and label design, Samona Magazine, promotional campaigns, brand visibility |
| Real Estate & Property | Jomayi Property Consultants | Advertising campaigns, media placement, corporate profiling, market visibility |
| Education | Naalya Schools (Namugongo, Bweyogerere, Lugazi), Namirembe Parents Primary School, Progressive Secondary School Kitintale | Institutional branding, admissions campaigns, event photography and video, media relations |

## Case study page (Phase 2)

`/work/:slug`. 3–4 studies, from candidates Samona Products, Naalya Schools, Jomayi Property Consultants and the Ministry of Defence (named, no logo, D42).

Structure: `PageHeader` (client, sector, services as badges) → **Challenge** → **Strategy** → **Execution** (with an image gallery) → **Impact** (only verified results) → related services → `CtaBand`.

Built (D40, D43): `app/routes/work.$slug.tsx` with `CaseStudyBody`, and `CaseStudyGrid` under the page header on Our work. The header shows the sector and services as `inverse` badges. Samona Products, Naalya Schools and Jomayi Property Consultants are live and list what we delivered (from the profiles); the brief, approach and results appear once the client supplies them in `app/content/case-studies.ts`.
