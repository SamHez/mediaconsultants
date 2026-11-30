# Component inventory

**This is the single list of components the site is built from.** Before building anything, look here. If what you need isn't listed, add a row first, then build it. When a component is finished, set its status to ✅.

Status: ⬜ not started · 🟨 in progress · ✅ done

## Layer 1: `components/ui/` (shadcn primitives)

Added with `pnpm dlx shadcn@latest add <name>`. Swap any lucide icon imports for Remix Icon right after adding (see the mapping at the end of this file).

| Component | Variants and notes | Used by | Status |
|---|---|---|---|
| `button` | variant: `default` (navy), `cta` (orange with a navy label: the main call to action, one per view), `secondary`, `outline` (transparent fill, so it matches its ground), `ghost`, `link`, `inverse` (white, on navy grounds and photo headers), `inverse-outline`. size: `sm`, `default`, `lg`, `icon`. Icons: every button with a text label carries one, except the hero's secondary "Our services". A button that goes to another page ends with `ArrowRight02Icon`; the contact form ends with `SentIcon`; Home, download, call and WhatsApp lead with their own icon. Mark a trailing icon `data-icon="inline-end"` and it nudges right on hover. Links styled as buttons use the Base UI `render` prop: `<Button render={<Link to="/contact" />}>`. | everywhere | ✅ |
| `badge` | `default`, `secondary`, `outline`, `muted`, `inverse` (on navy and photo headers) | case study tags, sector labels, Insights pillar labels | ✅ |
| `input` | 44px tall on mobile | contact form | ✅ |
| `textarea` | | contact form | ✅ |
| `label` | | contact form | ✅ |
| `field` | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup` | contact form | ✅ |
| `native-select` | Native `<select>` for "Service of interest". Better on phones than a custom select. | contact form | ✅ |
| `accordion` | `type="single" collapsible` | FAQ on service pages | ✅ |
| `separator` | | footer, lists | ✅ |
| `alert` | `default`, `destructive`, plus a `success` variant we add | form status | ✅ |

Don't add `card`, `carousel`, `dialog`, `tooltip` or `sonner` unless a page spec calls for them. `navigation-menu` and `sheet` were removed (D55): the header dropdown and the mobile panel are plain React and the native `<dialog>`, which kept about 80 KB of script out of every page.

## Layer 2: `components/layout/`

| Component | Props | Purpose | Status |
|---|---|---|---|
| `Container` | `size: "site" \| "narrow"` | Max width and side gutter. Every section's content sits in one. | ✅ |
| `Section` | `tone: "default" \| "subtle" \| "inverse"`, `spacing: "default" \| "compact" \| "top" \| "none"`, plus `id` and `aria-labelledby`. `top` clears the fixed island header for a section that opens the page (404). The v1 `tint` and `brand` tones were removed. | Vertical rhythm and background for every page section | ✅ |
| `SiteHeader` | — | The island (D34): a white `rounded-xl` bar with a border and `shadow-overlay`, inset from the window and aligned to the container, fixed over the photo header. Logo, 15px links at 85% navy with an orange bar under the current page, the Services menu (pillar icons in peach circles, blurb, "All services") dropping 10px below the bar, phone number from `xl`, and the orange `cta` button at the large (48px) size. | ✅ |
| `ServicesMenu` | `triggerClassName`, `current`, `scrolled`, `pathname` | The Services entry in the desktop navigation: a button that opens a panel with the four practice areas. Opens on hover (140 ms grace so the pointer can cross the gap), click, Enter or Space; closes on Escape (focus returns to the button), an outside click, focus leaving and a page change. A click right after a hover keeps it open. The panel is always in the HTML (hidden and `inert` until opened) so its links stay crawlable. Plain React, no menu library (D55). | SiteHeader | ✅ |
| `MobileNav` | — | Slide-in panel on the native `<dialog>` element (focus trap, Escape and inert background come from the browser): nav links, the orange `cta` button, call and WhatsApp. Closes on Escape, a tap on the dimmed area, the close button and a page change; the page behind does not scroll while it is open. Its trigger sits inside the island. | ✅ |
| `NavigationProgress` | — | A 2px orange line along the top of the window while the next page loads. Shown only if a navigation takes longer than 150 ms, so on a good connection (links prefetch on hover and touch) it never appears. Decorative, hidden from screen readers. Mounted once in the site layout. | Every page | ✅ |
| `ScrollToTop` | — | A round navy button with an orange arrow, fixed to the bottom-right corner (z-30, under the header). Hidden until the page has scrolled 600px, then fades in; it glides to the top, or jumps under reduced motion. Hidden from the tab order and screen readers while it is hidden. Mounted once in the site layout; the footer no longer has its own. | Every page | ✅ |
| `SiteFooter` | — | Light (D35). Logo, description and tagline; Company and Services links (two columns on phones); contact details with magenta icons; a legal line with Reg. No., TIN and the privacy link. | ✅ |
| `SkipLink` | — | "Skip to content". The first focusable element on every page. | ✅ |

## Layer 3: `components/shared/`

| Component | Props | Purpose | Status |
|---|---|---|---|
| `Logo` | `tone: "default" \| "inverse"` | Placeholder mark plus the company name ("Media Consultants", "Limited · Kampala") until the final SVG arrives | ✅ |
| `SectionHeading` | `title`, `lead?`, `align: "start" \| "split"`, `action?`, `as: "h1" \| "h2"` | The standard heading block for every section | ✅ |
| `PageHeader` | `eyebrow`, `title`, `lead`, `photo?`, `actions?`, `narrow?` | Top of every inner page. With `photo` it is a full-bleed banner (384px, 448px on `lg`) under the island header, with a navy wash and white text bottom-aligned (D26). Above the title sits a small orange label (`eyebrow`, e.g. "Contact MCL", "Our work"); there is no breadcrumb and no accent line (D53). Keep the lead to two lines on wide screens (about 120 characters at most). Without it (privacy) it is a light `surface-subtle` band that also starts behind the island; `narrow` lines it up with a prose column. | ✅ |
| `AccentRule` | `className?` | A short orange line (64px by 2px) that closes a block of text, like the reference's accent line. Decorative. Use it at the end of a text-only block, not on every section. | About intro | ✅ |
| `AccentTab` | `corner?: "tr" \| "tl" \| "bl" \| "br"`, `lgCorner?`, `className?` | A small orange rectangle (12px by 96px) flush in one corner of a **large** photo: Home about (top-right), the About photo (top-right), the process photo (bottom-left) and the large service cards (bottom corner on a phone, where the photo sits under the text; outer top corner from `lg`, via `lgCorner`). It has square corners and follows the rounded, clipping card or frame it sits in, so put it on a real card corner; over a bare rounded photo pass the matching `rounded-*`. Never on small card photos, blog images or page-header banners. Set it with `ResponsiveImage accent="…" accentLg="…"` or `PhotoFrame corner="…"`. Decorative. | `PhotoFrame`, `ResponsiveImage`, Home about | ✅ |
| `PhotoFrame` | `children`, `label?: string[]`, `className?` | A photo with the accent treatment: an `AccentTab` and, optionally, a white label card in small capitals with an orange rule on its left. The About photo's label is the four core values. | About intro | ✅ |
| `ArrowLink` | `href`, `external?`, `underlined?` | Text link with an arrow that nudges on hover. Uses a different arrow for external links. `underlined` adds a thin orange rule under the label and arrow, for a section's one main link (Home, "More about us"). | ✅ |
| `ResponsiveImage` | `src`, `alt`, `ratio`, `priority?`, `sizes` | The only way pages render images | ✅ |
| `Prose` | `children` | Long text, used for privacy and Insights posts | ✅ |
| `PillarIcon` | `name` | The icon for one of the four practice areas. | ✅ |
| `ContentIcon` | `name: IconName` | Maps icon names used in `app/content/` (`content/icons.ts`) to Remix line icons, so content stays plain data. | ✅ |
| `IconBox` | `children` | The one icon treatment: a round peach badge (`surface-accent`) with an orange icon (`brand-accent`). Inside navy sections it becomes a faint white fill with the bright orange. | ✅ |
| `FeatureGrid` | `items`, `columns?: 2 \| 3 \| 4`, `cards?` | Parallel points with an `IconBox`, a title and one line: advantages, values, purpose. `cards` puts each on a `rounded-lg` card (raised navy inside inverse sections). | ✅ |
| `ServiceCard` | `pillar`, `linkLabel`, `examples?`, `headingLevel?` | One practice area: 16:9 photo, pillar icon, title (the whole card links through it), summary, optional example services with magenta checks, link label. `rounded-lg`. | ✅ |
| `ButtonLink` | `href`, `external?`, `download?`, plus every Button prop | A Button that renders a router `Link` (or a plain anchor for `tel:`, `mailto:`, outside URLs and `download` files such as the capability statement PDF). Use it for every link that looks like a button. | ✅ |
| `RotatingText` | `items`, `interval?` (ms, default 2800), `className?` | Cycles short phrases in one spot, each sliding up into view (the home hero's orange line). All phrases share one grid cell, so the space fits the longest and nothing moves. Screen readers and search engines get only the first phrase (the rest are `aria-hidden` and `data-nosnippet`). Off under reduced motion; pauses while pointed at. | ✅ |
| `CaseStudyCard` | `study`, `linkLabel`, `headingLevel?` | One case study as a `rounded-lg` card: sector `IconBox` and badge, client name (the whole card links through it), one-line summary, link label. No photo until project photography arrives (Q9). | ✅ |
| `InsightCard` | `post`, `linkLabel`, `feature?`, `headingLevel?` | One Insights post: 16:9 cover, practice-area badge and date, title (whole card links), description, link label. `feature` lays the photo beside the text on wide screens. | ✅ |
| `ContactMethod` | `icon`, `label`, `value`, `href?`, `external?` | One way to reach MCL as a `rounded-lg` row: tinted `IconBox`, small label, value. With `href` the whole row is the link (tel:, mailto:, WhatsApp). Rendered inside a `<ul>`. | ✅ |

## Layer 4: `components/blocks/` (page sections)

Blocks take content through props, so they're reusable across pages.

| Block | Contents | Pages | Status |
|---|---|---|---|
| `HomeAbout` | — | Home's "who we are": the photo on an offset navy block (half the photo's width), with an orange `AccentTab` inside its top-right corner and a navy card across its bottom-left corner (on a phone the navy block is dropped and the card is smaller and sits inside the photo) holding the megaphone icon and the tagline on three lines ("Inform. Engage. Transform.", from `site.tagline`); beside it the intro from `content/home.ts`, two facts and an underlined "More about us" link, with a wide gap between the columns. | Home | ✅ |
| `HomeHero` | Flux layout (D35): a navy band under the island with the two-line display `h1` (its orange second line is a `RotatingText` over `homeHero.rotatingLines`: the headline, then the four practice areas), one line and two buttons, then three `rounded-lg` cards across the band's lower edge: the press photo (LCP) with a caption chip, the practice areas on raised navy, and the media we place with on `surface-accent`. Copy in `content/home.ts`. | Home | ✅ |
| `ClientMarquee` | `id`, `title`, `names`. A white strip under the home hero: a small label, then client names in the heading face with magenta dots, scrolling slowly. The list renders twice for a seamless loop (the copy is `aria-hidden`), pauses on hover, and stops and wraps under reduced motion. Text only until logos are cleared (Q4). The Ministry of Defence logo is never shown (D42). | Home | ✅ |
| `ServiceBento` | `id`, `title`, `lead?`, `pillars`, `linkLabel`, `layout?: "bento" \| "stack"`. Centred heading, then the practice areas as `rounded-lg` cards. `bento` (Home): wide, half, half, wide, three example services. `stack` (Services): every card wide, photo side alternating, the full service list in two columns. | Home, Services | ✅ |
| `WhyMcl` | Navy proof section (D35): centred heading and lead, the four advantages as raised cards (2×2), then three true figures (13 specialists, Kampala office, 4 sectors) with a photo behind the middle card. No testimonials. | Home | ✅ |
| `FeatureSection` | `id`, `title`, `lead?`, `items`, `columns?`, `tone?`. A centred heading over a `FeatureGrid` of cards. Used for purpose, vision and mission (3 columns, subtle) and the core values (4 columns, navy). | About | ✅ |
| `SectorGrid` | `id`, `title`, `lead?`, `showMediaNetwork?`, `tone?`. Centred heading, then the sectors as `rounded-lg` cards, two across: a tinted icon box beside the title in capitals, the clients as a chevron list (name in medium weight, detail line lighter and smaller), and what we did in a tinted strip at the foot. Optionally the media-house names below. | Our Work | ✅ |
| `MediaNetworkStrip` | `bare?`. "Placements across Uganda's leading media" plus media-house names (text only, Q4). `bare` drops its own section so it can sit inside `SectorGrid`. | Our Work, Media Relations | ✅ |
| `IntroSplit` | `id`, `eyebrow?`, `title`, `media`, `reverse?`, `tone?` | An optional eyebrow, the heading and copy in one half, the image in the other (equal halves, wide gap), and a short `AccentRule` closing the text. About uses it with the photo on the left. | About | ✅ |
| `ServiceList` | `id`, `title`, `lead?`, `services`, `action?`. Heading, line and button on the left (sticky on wide screens); every service as a `rounded-lg` card with a name and a description on the right, two columns. | Service pillar pages | ✅ |
| `ServiceCardGrid` | `id`, `title`, `pillars`, `linkLabel`. A heading and compact `ServiceCard`s (no example list), three across from `md`, on `surface-subtle`. | Service pillar pages ("Other practice areas") | ✅ |
| `ProcessSteps` | `id`, `title`, `lead?`, `photo?`, `tone?`. Heading, lead and the four steps as a numbered list (number in a small bordered square) beside a tall `rounded-lg` photo (D35). | Home, Services, About | ✅ |
| `CaseStudyGrid` | `id`, `title`, `lead?`, `studies`, `linkLabel`, `tone?`. Centred heading, then `CaseStudyCard`s three across. Renders nothing when there are no studies. | Our Work | ✅ |
| `CaseStudyBody` | `study`. A facts card (client, sector, linked services) held in view on the left; on the right the brief, approach, what we delivered (cards with magenta ticks) and results. Parts not yet supplied are left out (Q7). | Case study | ✅ |
| `TeamGrid` | `id`, `title`, `lead?`, `people` | Heading and line on the left (sticky on wide screens); each person as a `rounded-lg` card with a magenta rule, name and title on the right. No photo boxes until headshots arrive (D31). | About | ✅ |
| `CredentialsPanel` | `id`, `tone?` | Heading, line and a "Download capability statement" button on the left (D41); legal name, registration number, TIN, classification, team size and head office as label and value rows inside a `rounded-lg` card. Copy in `credentialsCopy` and `content/capability.ts`. | About | ✅ |
| `FaqList` | `id`, `faqs`, `title?`, `lead?`, `link?`. Heading, line and link on the left; the accordion on the right. | Home, service pillar pages | ✅ |
| `FooterCta` | `id`, `title?`, `lead?`, `briefHref?` | A rounded peach panel (`surface-accent`) inside the content width above the navy footer (D44). Title, line and both button labels default to `closingCta` in `content/site.ts` ("Partner with Media Consultants Limited", "Request a proposal", "Schedule a discovery call"); a page passes a `title` only when it has a more specific one, such as the practice-area pages. Never pass a generic `lead`. | Every page except Contact | ✅ |
| `ContactForm` | All form fields (see the Contact spec), validation, honeypot, status messages | Contact | ✅ |
| `ContactDetails` | — | Heading and line, then phone, WhatsApp, email, head office and opening hours as `ContactMethod` rows, and a "Get directions" link to Google Maps. Copy in `content/contact.ts`. | Contact | ✅ |
| `NotFound` | — | The 404 page: a `subtle` `Section spacing="top"` with one centred `rounded-lg` card (compass `IconBox`, H1, a line with the phone number, three buttons). Used by the catch-all route (and so by the prerendered `/404`). Copy in `content/utility.ts`. | 404 | ✅ |
| `TestimonialGrid` | `id`, `title`, `lead?`, `items`, `tone?`. Approved client quotes as `rounded-lg` figure cards (quote, magenta rule, name, title and organisation), two or three across. A grid, not a carousel. Renders nothing while `content/testimonials.ts` is empty (Q8). | Home | ✅ |
| `InsightsGrid` | `id`, `title`, `posts`, `linkLabel`, `featureFirst?`, `tone?`. `InsightCard`s three across (two when there are two); `featureFirst` runs the newest post wide above them. | Insights, Insights post ("More insights") | ✅ |
| `InsightArticle` | `post`. The body blocks in `Prose` at lead size with generous spacing, in one centred reading column, then a link to the related practice area. Cover, byline and date live in the photo `PageHeader`. | Insights post | ✅ |

## Icons

`components.json` sets `iconLibrary` to `remixicon`, so `shadcn add` writes Remix Icon imports for you (for example `RiArrowDownSLine` in the accordion). Check each generated file for a stray `lucide-react` import. Our own code imports from `@remixicon/react` directly.

Structured data is not a component: `buildMeta()` in `app/lib/seo.ts` emits the JSON-LD for every page, so there is no `JsonLd` component.

## Retired in v2

Deleted in phase 7: `FactList` (no page uses it). Deleted in phase 5: `ClientsBySector`, `PurposeStatements` and `ValuesList` (replaced by `SectorGrid` and `FeatureSection`). Deleted in phase 4: `ServiceDirectory` (replaced by `ServiceBento` and `ServiceCardGrid`). Deleted in phase 3: `LedgerStrip` (stats row of numbers that didn't matter to visitors), `IntroStatement`, `ServiceShowcase`, `AdvantagesGrid` and the unused `CheckList`. Deleted in phase 2: `UtilityBar`, `CtaBand`.
