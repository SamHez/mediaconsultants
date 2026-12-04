# Build checklist

Tick items in the same commit as the work. `[x]` done · `[ ]` to do · `[~]` partly done (see the note beside it).

**Last updated:** 2026-11-27

## Redesign v2 (D27)

A full remake following [05_redesign/00_plan.md](05_redesign/00_plan.md). Each phase passes `npm run check`, is screenshotted at 1440 and 390 px, and is approved before the next one starts.

- [x] Plan: critique of v1, direction, palette, type, page structure and phases
- [x] Phase 1, foundation: logo-based navy and magenta tokens (D28); General Sans self-hosted and the new type scale (D29); `tint` tone removed; `brand` tone set to raised navy for now; focus ring turns white on navy; favicon recoloured; dev-only `/styleguide` (D32); tokens, principles and decisions docs updated
- [x] Phase 1 review approved by the client
- [x] Phase 2, shell: single fixed header, transparent then solid (D30); Services menu with icons; mobile nav; `FooterCta` replaces `CtaBand`; footer rebuilt with icons; `PageHeader` taller, bottom-aligned and under the bar; utility bar, pill shape and `brand` tone removed; `handle.solidHeader` for privacy and 404 (D33)
- [x] Phase 2 review approved by the client
- [x] Phase 3, home: hero with `ServiceQuickLinks`; who we are with `FactList`; `ServiceGrid` of `ServiceCard`s; `WhyMcl` navy band with `FeatureGrid`; process as cards; `SectorGrid` with the media network; `FooterCta`. Home copy moved to `content/home.ts`; `IconBox` and `ContentIcon` added; advantages shortened to one sentence; four retired blocks deleted
- [x] Phase 3 revision after review (D34): island header; ~600px hero with headline, one line and two buttons; practice-area bar removed; `ClientMarquee` under the hero; sector cards moved off Home
- [x] Home rebuilt on the Flux layout (D35): navy hero with three cards, marquee, `ServiceBento`, steps beside a photo, navy proof section, FAQ, rounded CTA panel, light footer
- [ ] Client approves the five home FAQ answers (drafts in `content/home.ts`)
- [x] Phase 3 review approved by the client
- [x] Phase 4, services (Flux layout, D35): Services index with `ServiceBento` `layout="stack"`; pillar template with `ServiceList` cards, FAQ split and `ServiceCardGrid`; page copy moved to `content/services.ts`; `ServiceDirectory` deleted
- [x] Phase 4 review approved by the client
- [x] Phase 5, About and Our work (Flux layout, D35): About with `FeatureSection` for purpose and values, `TeamGrid` cards without photo boxes (D31), the credentials card and the shared steps; Our work with `SectorGrid` cards; page copy in `content/about.ts`; `FeatureGrid` gains `cards` and is reused by `WhyMcl`; `ClientsBySector`, `PurposeStatements` and `ValuesList` deleted
- [x] Phase 5 review approved by the client
- [x] Phase 6, Contact, Privacy and 404: Contact form in a card beside `ContactMethod` rows; plain `PageHeader` band for privacy with its title lined up; 404 as a centred card; `Section spacing="top"`; `clearHeader` handle removed (D36); copy in `content/contact.ts` and `content/utility.ts`
- [x] Phase 6 review approved by the client
- [x] Phase 7, clean-up and QA (2026-11-28):
  - Removed: `FactList`, the `titleFor` helper, the `animate-rise`, `container-display` and `text-label` tokens, the Host Grotesk package. OG image redone in the new navy, magenta and General Sans.
  - Fixed: the 404 page rendered twice at any URL other than `/404` (two 404 routes with different ids, and a param route for services). One catch-all route now serves every missing address; each practice area is an exact route (D38).
  - Fixed: the pale hero card overflowed at 768 px; the cards now grow with their content.
  - Automated audit over 11 pages at 360, 390, 768, 1024 and 1440 px: one `h1`, no horizontal overflow, alt text on every image, every link and button named, no duplicate ids, no heading-level jumps, text contrast. Clean. Text over the photo headers measured from pixels: worst case 5.2:1.
  - Keyboard: the skip link is the first stop and every focus stop on Home, Contact and a service page shows a visible ring. Reduced motion stops the marquee.
  - Lighthouse (mobile, simulated slow 4G): Accessibility, Best Practices and SEO 100 on Home, About, Contact and a service page. Performance 87 to 90 against the 95 target; LCP 3.6 to 4.1 s against 2.0 s. See "Open" below.
  - Open: performance. Home loads about 208 KB of compressed JavaScript (React, the router and the menu components) plus 73 KB of fonts before the hero can paint on the simulated slow connection. Reaching 95 needs a decision (see the notes in the Phase 7 report): lazy-load the mobile menu, or accept 90 with real-world load times far below the simulation.
- [x] Palette v3, navy and orange from the client's reference (D44): new navy, orange and neutral scales; `cta` tokens and Button variant on the header, hero and mobile menu; orange eyebrows, marks, focus ring and the hero's accent line; peach `IconBox` and `FooterCta`; accent tokens switch to orange-400 inside navy grounds; style guide, OG image and capability PDF updated; tokens doc rewritten with measured contrast
- [x] Tight corners (D45): radius scale locked to 2, 4, 6 and 8px; buttons and badges no longer pills; cards and images at 6px, header and closing panel at 8px
- [x] Button icons: trailing arrow on every button that goes to another page (header and mobile CTA, hero, Explore, 404), send icon on the contact form, home icon on the 404 and error pages; trailing icons marked `data-icon="inline-end"` nudge on hover
- [x] Header: 15px nav links at 85% navy, 48px call-to-action button
- [x] Rotating hero line (D46): `RotatingText` cycles the orange line through one phrase per practice area; stable text for screen readers and search; off under reduced motion
- [x] Type weights (D47): display, h1 and h2 at 600, h2 28→42px; body copy at 300. Applied site-wide: smaller `h2`s (articles, privacy, case studies, Contact) at 600 too; OG image and capability PDF headings at 600
- [x] Removed eight generic section intros (home services and process, About values and process, Services list and process, Our work case studies and clients). Page-header leads, FAQ pointers, closing-panel lines and lines with real facts stay
- [x] `text-title` (22→28px, 500) for the large practice-area card titles, so they no longer match the section heading size
- [x] Font-size consistency pass (D48): measured every text element on 11 pages at 1440px and 3 at 390px; running text 15px, chrome 14px, cards 20px, list rows 18px; FAQ questions 18px General Sans; heading weight 600 now applies (was a bug)
- [x] Headings back to weight 500 everywhere (D49), after 600 proved too heavy; OG image and capability PDF rebuilt
- [x] Copy pass against MCL Profile-2026 (D50): plain-text copy of the profile added; hero lead, rotating line, practice-area descriptions, advantages, client headings and the closing banner rewritten from its facts; the eight generic closing lines replaced by one default; no em dashes or banned words (checked by search); capability PDF unaffected
- [ ] Client to approve the home FAQ answers and the pillar FAQ answers (drafted by us from the profile, not in it)
- [x] Home about section after the reference: tagline card on the photo, narrower navy block, wider column gap, underlined link (`ArrowLink underlined`); footer shows the full tagline (short line plus "Your strategic partner in media, public relations and digital innovation.")
- [x] Home hero shortened from about 830px to about 690px on desktop (padding only, so it is never full viewport height); phone about 725px
- [x] Flat cards (D51): shadows removed; `card` flips against the section (white on tint, tint on white); tinted ground is navy-100; hover is a fill change; sector cards restructured
- [x] Accent details (D52): `AccentRule`, `AccentTab`, `PhotoFrame`; About intro rebuilt (eyebrow, photo left with values card and orange tab, accent line); Home about photo gets the tab
- [x] Peach tint instead of pale navy (D53); page headers: orange label above the title, no breadcrumb or accent line; leads two lines on wide screens (measured on every page header at 1440px: none over two lines)
- [x] `AccentTab` moved inside the photo's top-right corner (it was on the outside edge)
- [x] Accent tab on photos across the site in mixed corners (process photo bottom-left, large service cards on their outer top corner, small card photos rotating); not on blog images or header banners; card hover is peach on every section
- [x] Accent tab limited to large photos: removed from the small service-card photos (Home and Other practice areas) and blog images; the size option and corner rotation are gone
- [x] WhatsApp icon in the WhatsApp brand green (`whatsapp` token) on the Contact row, closing panel button and mobile menu
- [x] Accent tab fixed on phones: large service cards put it on the card's curved bottom corner when stacked (it was on the photo's square corner), top corner from `lg`; the tab no longer rounds itself, the clipping card does
- [x] FAQ hand-drawn arrow rotated to point down at the questions when they stack under the heading (phone and tablet); unchanged from `lg`
- [x] Outline button has a transparent fill (was white), so it matches the peach closing panel and every other ground it sits on
- [x] Home about on phones: navy block removed, tagline card smaller and inside the photo; hero background shifted slightly in from the right edge on phones
- [x] Floating `ScrollToTop` button (appears after 600px of scrolling) replaces the one in the footer; mobile overflow audit at 470, 414, 375 and 320px: no horizontal overflow on any page (fixed the capability download button and the case-study sector badge)
- [x] New navy and orange logo (D54): `pnpm logo` builds the header logo, white footer logo, favicons and touch icon from `assets-src/logo/mcl-logo-source.png`; social image and capability PDF rebuilt
- [x] Logo and favicon URLs carry a version (`logoVersion` in `app/lib/asset-version.ts`): the files keep fixed names and the host caches images for a day, so the old logo stayed visible after a deploy. Bump it whenever `pnpm logo` is re-run
- [x] Performance round (D55): header dropdown (`ServicesMenu`) and mobile panel (`MobileNav` on the native `<dialog>`) replace the Base UI navigation menu and sheet, so about 25 KB gzipped (80 KB raw) less script on every page; links prefetch on hover and touch; `NavigationProgress` loading line along the top for slow navigations; hero image `fetchpriority="high"` with a scale-only settle (no fade) so it counts as painted at once; photos at 480, 768, 1080 and 1440 px (`pnpm images`), partner logos at 192 px, logo at 400 px (12 KB); footer logo lazy; header photo `sizes="100vw"`; Brotli and a week of caching for photos in `.htaccess`. Lighthouse mobile 90 to 91, desktop 100 (was 84 to 90 and 99)
- [x] SEO round (D56): titles at 65 characters or fewer and keyword-led, descriptions 140 to 160 and unique; robots meta with `max-image-preview:large`; `og:image:alt`; `og:type` article with a published time on Insights posts; `WebSite`, `AboutPage`, `ContactPage`, `CollectionPage` and case-study `WebPage` JSON-LD, plus a postal address and contact point on the organisation; sitemap `lastmod` only where a page has a real date; `public/llms.txt`; every image has `width` and `height`; new `pnpm seo` audit runs at the end of `pnpm check`
- [x] Switched from pnpm to npm (D57): `package-lock.json`, CI and deploy workflows, scripts and docs
- [ ] Client review of palette v3 (the logo now carries the orange, so the magenta question is closed)

## Design pass v1 (superseded by v2)

A second pass after the first build was judged too generic. Kept for history.

- [x] Navbar: utility bar, wordmark, underline states, Services mega-menu, mobile menu
- [x] Home: hero, ledger, statement with wide photo, services directory, process, clients, advantages, closing call to action
- [x] Footer: four-column grid fixed
- [x] `cn()` fixed so custom type sizes survive colour classes (`app/lib/utils.ts`)
- [x] Body font switched to DM Sans; Host Grotesk kept for headings (D20)
- [x] Home refactor, section by section: island navbar (D21)
- [x] Type scale reduced and headings lightened to 500, site-wide (D22)

## Phase 0: Planning

- [x] Read client context (both profiles in `00_context_and_content/`)
- [x] Resolve conflicts between profiles: domain, Jomayi name, core values ([decisions](01_project/02_decisions.md) D1–D3)
- [x] Choose framework: React Router v8 static prerender (D10)
- [x] Choose primary colour, font and icon set (D8, D9, D12)
- [x] Choose hosting: Momentum Hosting (D14)
- [x] Planning docs: brief, decisions, open questions
- [x] Tech stack docs
- [x] Design system docs
- [x] Page specs for every launch page
- [ ] Client answers to blocking questions Q1–Q6 ([open questions](01_project/03_open-questions.md))

## Phase 1: Project setup

- [x] Scaffold React Router v8 framework-mode app with pnpm
- [x] `ssr: false` and `prerender` driven by `getStaticPaths()` in `react-router.config.ts`
- [x] TypeScript strict and path alias `~/`
- [x] Tailwind v4
- [x] `shadcn init` on Base UI, with `components.json` aliases matching `~/` and Remix Icon as the icon library
- [x] `@remixicon/react`, `@fontsource-variable/host-grotesk` and `@fontsource-variable/dm-sans` installed
- [x] ESLint (with jsx-a11y and react-hooks) and Prettier (with the Tailwind plugin)
- [x] `pnpm check` script (typecheck, lint, format check, build)
- [x] `.env.example` and `.gitignore`
- [x] GitHub Actions CI (install, check, build with one retry) and a manual deploy workflow
- [ ] First commit and push

## Phase 2: Design system in code

- [x] `app/app.css` tokens, as in [02_tokens.md](03_design-system/02_tokens.md)
- [x] Tailwind default palette disabled (`--color-*: initial`)
- [x] Base layer: focus ring, `text-wrap` rules, reduced-motion handling
- [x] shadcn primitives added, converted to Remix Icon by the CLI, and tuned to the tokens
- [x] Button `inverse` and `inverse-outline` variants, Alert `success` variant
- [x] Layout components: Container, Section, SkipLink, Breadcrumbs, SiteHeader, MobileNav, SiteFooter
- [x] Shared components: Logo, SectionHeading, PageHeader, ArrowLink, ButtonLink, CheckList, ResponsiveImage, Prose, ContactMethod
- [x] Image pipeline: `pnpm images` converts `assets-src/photos` to WebP at 640, 960 and 1440 px, plus 2400 px for full-bleed (D18, D25, D37)
- [ ] A component preview route to review every component in one place. Skipped for launch.

## Phase 3: Content and layout shell

- [x] `app/content/site.ts`: contacts, hours, registration, navigation
- [x] `services.ts`, `company.ts` (process, advantages, purpose, values, team, clients, media houses)
- [x] `lib/seo.ts` `buildMeta()`, `lib/schema.ts` builders, `lib/site-routes.ts`
- [x] Client images processed and logged in `assets-src/photos/CREDITS.md` (D25)

## Phase 4: Pages (launch)

- [x] Home: all launch sections built, with stock photography ([spec](04_pages/01_home.md))
- [x] Home hero: full-bleed press-briefing photo with navy overlay (D26)
- [x] Page headers with a background photo on About, Services, the four pillar pages, Our work and Contact (D26). Privacy keeps the plain header.
- [~] About, including leadership and credentials ([spec](04_pages/02_about.md)). Team shows initials until headshots arrive.
- [x] Services index ([spec](04_pages/03_services.md))
- [x] Pillar pages: Media Relations, Research & Reputation, Digital & Branding, Production & Events
- [x] Pillar FAQs drafted from the profile wording
- [ ] Pillar FAQs approved by the client
- [x] Our Work ([spec](04_pages/04_work.md))
- [x] Contact page and form ([spec](04_pages/05_contact.md))
- [x] PHP contact endpoint, tested locally: validation, origin check, honeypot, timing, header injection, rate limit
- [ ] Contact endpoint tested on the real host with real email delivery
- [x] Privacy policy drafted
- [ ] Privacy policy reviewed by the client
- [x] 404 page, prerendered at `/404` and copied to `404.html`

## Phase 5: SEO

- [x] Every route exports `meta` through `buildMeta()`
- [~] Open Graph image: one site-wide image. Per-page images are a later improvement.
- [x] JSON-LD: Organization, ProfessionalService, Service, FAQPage, BreadcrumbList
- [x] `sitemap.xml` generated after build from the prerendered pages
- [x] `robots.txt`
- [~] Favicon: SVG only. No `.ico` or web manifest yet.
- [ ] Rich Results Test passes for Home, a pillar page and Contact (needs the live site)

## Phase 6: Quality

- [x] No horizontal overflow at 390 px on Home, About, Services, a pillar page, Contact and Privacy (browser-checked 2026-11-25). Still to look at by eye: 768 and 1024 px.
- [~] Lighthouse mobile (simulated slow 4G, local preview with gzip), 2026-11-25: Home 100/100/100/100, Contact 100/100/100/100, Media Relations 96/100/100/100. The pillar page's LCP is 2.8 s simulated, above the 2.0 s target. Re-run on the live host.
- [~] Performance budgets: Home is 309 KiB total with LCP 0.8 s. Per-page JS budget not yet measured.
- [~] Keyboard: first Tab stop is the Skip link, and focus moves to the first invalid form field. Still to do: a full keyboard pass through the Services menu and mobile menu.
- [ ] Screen reader spot-check (NVDA or VoiceOver) on Home and Contact
- [ ] Real devices: an Android phone on mobile data, plus desktop Chrome, Safari and Firefox
- [x] Form tested in a real browser against the real PHP endpoint (2026-11-25): validation errors, focus on first error, preselected service, success message, and a correctly formed email written to the outbox. The failure state is still to test on the host.
- [x] Copy proofread against the source profiles. No invented facts (2026-11-28). Every service, value, client, process step, credential and contact detail in MCL Profile-2026 is on the site. The home hero, who-we-are and closing panel now carry the profile's positioning (ICT plus media practice, who MCL serves, "extension of your team"); the two weaker advantages were restored to the profile's points; the FAQ's lower-case day names were fixed; "General inquiry" became "General enquiry". Profile copy that uses banned words ("elevate", "seamless") was rewritten, not copied.
- [ ] AI-slop review against [principles](03_design-system/01_principles.md#banned-ai-slop-checklist)

## Phase 7: Launch

- [x] `public/.htaccess` written (HTTPS, www redirect, clean URLs, 404, caching, headers)
- [ ] `.htaccess` rules tested on Momentum Hosting, including the 404 status and trailing-slash behaviour
- [ ] Hosting access confirmed (Q1), staging subdomain set up
- [ ] DNS pointed and HTTPS active
- [ ] Contact config file placed above the web root, mailbox `noreply@` created
- [ ] Google Search Console verified and sitemap submitted
- [ ] Bing Webmaster Tools
- [ ] Analytics (Q14)
- [ ] Google Business Profile created or updated with matching details

## Phase 8: After launch

- [x] Final logo swapped in as WebP (D23). Still to do: SVG file and a matching favicon (Q12)
- [~] Case study pages (Q7): `/work/<slug>` pages and `CaseStudyGrid` on Our work are live for Samona Products, Naalya Schools and Jomayi Property Consultants, showing what we delivered from the profiles (D43). Still to add from the client: the brief, approach, verified results and photos for each
- [~] Testimonials (Q8): `TestimonialGrid` on Home, rendering nothing until real approved quotes are added to `app/content/testimonials.ts` (D40)
- [ ] Real photography to replace the stock photos (Q9)
- [ ] Social links (Q10)
- [x] Insights blog with the first 3 posts: index and post pages, Article schema, and three published posts (press releases, crisis communication, opinion polls), linked from the header and footer (D43). Who writes the next posts is still open (Q11)
- [x] Capability statement PDF: two A4 pages built by `pnpm capability` from the content files, downloadable from the About credentials card (D41)
- [ ] Per-page Open Graph images, `.ico` favicon and manifest
- [ ] Playwright, axe and Lighthouse CI added to the pipeline
