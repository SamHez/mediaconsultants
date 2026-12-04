# SEO

The goal is to rank in Ugandan searches for MCL's services and to look trustworthy when shared on WhatsApp, LinkedIn and X.

## Per page (enforced by `buildMeta()`)

| Field | Rule |
|---|---|
| `<title>` | `Page topic | Media Consultants Limited`. Aim for 60 characters, **maximum 65** (search results cut it off there; `npm run seo` fails above that). The home page leads with the brand. Inner pages lead with what the page is about, with a place where it fits ("Communication Services in Uganda"). An Insights post uses `Title | MCL` when that fits in 65 characters and the bare title when it does not. |
| Meta description | 140–160 characters (`npm run seo` fails below 120 or above 160, warns below 140). Specific, with a location where it fits ("in Kampala", "across Uganda"). Never the same on two pages. |
| Robots | `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`, so results may show full-size image previews and full snippets. `noindex, follow` on the 404 page only. |
| Canonical | Absolute URL on `https://mediaconsultants.co.ug`, no trailing slash, no query string. |
| Open Graph | `og:title`, `og:description`, `og:url`, `og:image` (1200×630 PNG in `public/og/`) with `og:image:alt`, `og:type` (`article` on Insights posts, with `article:published_time`), `og:locale=en_UG`, `og:site_name`. |
| Twitter | `twitter:card=summary_large_image`. |
| Headings | One `<h1>` per page. No skipped heading levels. |
| Language | `<html lang="en">`. |

Each page spec in [../04_pages/](../04_pages/) lists its title, description and target keywords.

## Structured data (JSON-LD)

| Where | Schema |
|---|---|
| Every page | `Organization` with name, URL, logo, postal address, `ContactPoint` and `sameAs` social links (once the client supplies them, Q10) |
| Home | `WebSite` and `ProfessionalService` (a subtype of `LocalBusiness`) with address, phone and opening hours, plus `FAQPage` |
| Contact | `ContactPage` and `ProfessionalService` |
| About | `AboutPage` |
| Services, Our work and Insights lists | `CollectionPage` |
| Case studies | `WebPage` |
| Service pages | `Service` with `provider` set to the organisation and `areaServed` set to Uganda |
| Every page except Home | `BreadcrumbList` |
| Insights posts | `Article` with headline, dates, image, author and publisher |

Builders live in `app/lib/schema.ts`. Validate them with Google's Rich Results Test before launch.

## Site-wide files

- **`sitemap.xml`** is generated after the build from the prerendered pages. Every URL appears once. A page gets a `lastmod` only when it has a real modified date (an Insights post's `dateModified`); the build date is not used, because a `lastmod` that changes without the page changing teaches search engines to ignore it.
- **`robots.txt`** allows everything except `/api/` and points to the sitemap.
- **`llms.txt`** (`public/llms.txt`) is a plain summary of the company, its four practice areas and its key pages for AI assistants and search tools. Keep it in step with the site's facts when services or contact details change.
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

## The audit: `npm run seo`

`scripts/seo-audit.mjs` reads the built site and checks every page: title and description length, duplicates across pages, canonical and `og:url`, robots, Open Graph tags, one `h1`, no skipped heading levels, `alt`, `width` and `height` on every image, JSON-LD that parses and has the right type for the page, and internal links that resolve to a page or file. It also checks that the sitemap lists every page and that `robots.txt` points to it. It runs as the last step of `npm run check`, so a long title or a missing alt fails before it ships.

It cannot see the live site. After launch, also check Google Search Console (submit the sitemap, then watch Coverage and Core Web Vitals) and run the Rich Results Test on the home, a service and an Insights page.
