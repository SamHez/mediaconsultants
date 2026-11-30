# Sitemap and navigation

## Pages

| URL | Page | Spec | Release |
|---|---|---|---|
| `/` | Home | [01_home.md](01_home.md) | Launch |
| `/about` | About us | [02_about.md](02_about.md) | Launch |
| `/services` | Services | [03_services.md](03_services.md) | Launch |
| `/services/media-relations` | Media Relations & Strategic Content | [03_services.md](03_services.md#pillar-page-template) | Launch |
| `/services/research-reputation` | Research, Public Opinion & Reputation Management | 〃 | Launch |
| `/services/digital-branding` | Digital, Web & Creative Branding | 〃 | Launch |
| `/services/production-events` | Production, Events & Stakeholder Engagement | 〃 | Launch |
| `/work` | Our work & clients | [04_work.md](04_work.md) | Launch |
| `/work/:slug` | Case study | [04_work.md](04_work.md#case-study-page-phase-2) | Phase 2 |
| `/insights` | Insights | [06_insights.md](06_insights.md) | Phase 2 |
| `/insights/:slug` | Insights post | [06_insights.md](06_insights.md) | Phase 2 |
| `/contact` | Contact us | [05_contact.md](05_contact.md) | Launch |
| `/privacy` | Privacy policy | [07_utility-pages.md](07_utility-pages.md) | Launch |
| `*` | 404 | [07_utility-pages.md](07_utility-pages.md) | Launch |

## Header navigation

```
[Logo → /]   About   Services ▾   Our work   Insights*   Contact     ☎ +256 703 641 137   [Request a consultation]
```

- **Services ▾** opens a menu with the four pillars (each with a one-line summary) and "All services".
- **Insights\*** stays hidden until Phase 2 has at least 3 posts.
- **Request a consultation** goes to `/contact`.
- **Mobile:** logo, then a menu button that opens a slide-in panel with the same links, a full-width "Request a consultation" button, phone and WhatsApp.
- The current page is marked with `aria-current="page"` and a magenta underline.
- The bar is transparent over photo headers and turns solid white on scroll (D30). There is no utility bar.

## Footer

| Column | Contents |
|---|---|
| Brand | Logo, tagline "Inform. Engage. Transform.", one-line description |
| Company | About, Services, Our work, Insights (Phase 2), Contact |
| Services | The 4 pillar pages |
| Contact | Address, phone, WhatsApp, email, hours |

Above the footer, every page except Contact ends with the `FooterCta` contact block.

Bottom row: `© 2026 Media Consultants Limited · Reg. No. 159 119 · TIN 1002767387 · Privacy policy`

The year comes from the build date. Social icons are added once the URLs arrive (Q10).

## Contact facts (single source: `app/content/site.ts`)

| Field | Value |
|---|---|
| Legal name | Media Consultants Limited |
| Address | Plot 20, Old Kampala Road, Yiga Chambers, Kampala, Uganda |
| Phone and WhatsApp | +256 703 641 137 |
| Email | info@mediaconsultants.co.ug |
| Hours | Monday–Friday 8:00 AM–5:30 PM EAT. Saturday by appointment. |
| Registration No. | 159 119 |
| TIN | 1002767387 |
| Website | https://mediaconsultants.co.ug |
