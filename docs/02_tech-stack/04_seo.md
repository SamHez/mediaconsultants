# SEO

The goal is to rank in Ugandan searches for MCL's services and to look trustworthy when shared on WhatsApp, LinkedIn and X.

## Per page (enforced by `buildMeta()`)

| Field | Rule |
|---|---|
| `<title>` | `Page topic | Media Consultants Limited`. Aim for 60 characters, maximum 65. The home page leads with the brand. |
| Meta description | 140–160 characters. Specific, with a location where it fits ("in Kampala", "across Uganda"). |
| Canonical | Absolute URL on `https://mediaconsultants.co.ug`, no trailing slash, no query string. |
| Open Graph | `og:title`, `og:description`, `og:url`, `og:image` (1200×630 PNG in `public/og/`), `og:type`, `og:locale=en_UG`, `og:site_name`. |
| Twitter | `twitter:card=summary_large_image`. |
| Headings | One `<h1>` per page. No skipped heading levels. |
| Language | `<html lang="en">`. |

Each page spec in [../04_pages/](../04_pages/) lists its title, description and target keywords.

## Structured data (JSON-LD)

| Where | Schema |
|---|---|
| Every page (from `root.tsx`) | `Organization` with name, URL, logo, contact point and `sameAs` social links |
| Home and Contact | `ProfessionalService` (a subtype of `LocalBusiness`) with address, phone, opening hours and geo coordinates |
| Service pages | `Service` with `provider` set to the organisation and `areaServed` set to Uganda |
| Every page except Home | `BreadcrumbList` |
| Insights posts (Phase 2) | `Article` |

Builders live in `app/lib/schema.ts`. Validate them with Google's Rich Results Test before launch.

## Site-wide files

- **`sitemap.xml`** is generated after the build from `getStaticPaths()`. Every prerendered URL appears once, with a `lastmod` date.
- **`robots.txt`** allows everything and points to the sitemap.
- **Redirects:** `www.mediaconsultants.co.ug` → `mediaconsultants.co.ug` (301), and HTTP → HTTPS.
- **404:** a real 404 page. The host must serve it with status 404, not 200.

## Target keywords (starting set)

| Page | Primary | Secondary |
|---|---|---|
| Home | PR agency Uganda, media consultants Kampala | communications agency Kampala |
| Media Relations | media buying Uganda, press release distribution Uganda | advert placement New Vision / Daily Monitor |
| Research & Reputation | opinion polls Uganda, public perception research | crisis communication Uganda |
| Digital & Branding | website design Kampala, branding agency Uganda | social media management Uganda |
| Production & Events | corporate documentary production Uganda | event management Kampala, rapporteur services Uganda |

## Off-site items (client action)

- Set up or claim a **Google Business Profile** at the exact address and phone number shown on the site.
- Keep the name, address and phone number identical everywhere: the website, the Business Profile, social profiles and directories.
- Submit the sitemap in Google Search Console and Bing Webmaster Tools after launch.
