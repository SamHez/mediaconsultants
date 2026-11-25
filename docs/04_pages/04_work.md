# Our work & clients `/work`

**Job of the page:** prove the track record with real clients, grouped by sector.

## SEO

| Field | Value |
|---|---|
| Title | `Our Work & Clients | Media Consultants Limited` |
| Description | `Communication work for the Ministry of Defence, Samona Products, Jomayi Property Consultants, Naalya Schools and other clients across Uganda.` |
| H1 | Work for institutions and brands across Uganda |
| Schema | BreadcrumbList |

If Q3 says the Ministry of Defence can't be named, remove it from the description and use the sector only.

## Sections (launch)

| # | Section | Block | Content |
|---|---|---|---|
| 1 | Page header | `PageHeader` | Eyebrow `KAMPALA — OUR WORK` |
| 2 | Clients by sector | `ClientsBySector` (full) | One row per sector, with clients and scope of engagement (table below) |
| 3 | Media network | `MediaNetworkStrip` | |
| 4 | Call to action | `CtaBand` | "Have a project like these?" |

| Sector | Clients | Scope |
|---|---|---|
| Public Service & Defence | Ministry of Defence (Somalia Mission & UPDF NAADS Task Force) | Strategic PR, institutional documentation, media coordination, stakeholder reporting |
| Consumer Goods & Manufacturing | Samona Products | Packaging and label design, Samona Magazine, promotional campaigns, brand visibility |
| Real Estate & Property | Jomayi Property Consultants | Advertising campaigns, media placement, corporate profiling, market visibility |
| Education | Naalya Schools (Namugongo, Bweyogerere, Lugazi), Namirembe Parents Primary School, Progressive Secondary School Kitintale | Institutional branding, admissions campaigns, event photography and video, media relations |

## Case study page (Phase 2)

`/work/:slug`. 3–4 studies, from candidates Samona Products, Naalya Schools, Jomayi Property Consultants and (if Q3 allows) the Ministry of Defence.

Structure: `PageHeader` (client, sector, services as badges) → **Challenge** → **Strategy** → **Execution** (with an image gallery) → **Impact** (only verified results) → related services → `CtaBand`.

Once the studies exist, add a `CaseStudyGrid` section to this page under the page header.
