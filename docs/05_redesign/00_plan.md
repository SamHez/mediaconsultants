# Redesign plan (v2)

**Status:** proposed, 2026-11-27. Nothing here is built yet. Each phase ends with a review at 1440 px and 390 px before the next one starts.

The client judged the current build "a simple template site": text too large, structure weak, and a colour that doesn't belong to the brand. This is a full visual and structural remake. The stack, content files, routes, SEO and contact form stay as they are.

## 1. What's wrong now

Measured on the current build (`pnpm build`, screenshots at 1440 px):

| Area | Problem |
|---|---|
| Colour | The primary blue `#4462EF` is a bright periwinkle that appears nowhere in the logo. The logo is navy `#041A42` and magenta `#E3057F`. The navy used for the footer and overlays (`#141F4C`) is an indigo, not the logo navy either. So the site has three blues and none of them is the brand. The full-width bright-blue CTA band is the loudest thing on every page. |
| Header | Two stacked bars: a navy utility bar, then a grey translucent pill floating over a dark photo, which reads as a muddy grey strip. Nav links are 16px, the same size as body text, while the logo is only 28px tall, so the links outweigh the brand. |
| Type | DM Sans has a large x-height, so 16px body and 18px leads read big. The home "statement" paragraph is set at heading size. Headings are 30px, which is close to the body size, so hierarchy comes from colour, not scale. |
| Structure | Almost every section is the same pattern: a heading, then rows of text separated by hairlines (services, clients, advantages, values, purpose, credentials). Nothing has visual weight, there are no icons, and long stretches of white space carry nothing. |
| Filler | The ledger shows "4", "4" and "159 119" (a registration number) as big stats. That's the template habit of having a stats row, filled with numbers nobody cares about. |
| Repetition | The four-step process appears on Home, About and Services. |
| Unfinished look | The team grid shows large pale squares with initials. |
| Hero | Short (about 540 px) and starts right under the header, with a grey second line. It has none of the presence the full-bleed photo should give. |

## 2. Direction

**A confident corporate consultancy in the logo's navy.** The reference is the structure of [Konkrid](https://uicore.pro/templates/konkrid/): a full-bleed photo hero, a clean header over it, image-led sections alternating with plain ones, and a strong closing contact block. We take that rhythm, not its layouts, copy or assets.

Rules for v2:

1. **Navy does the work.** Logo navy is the main action colour on light grounds and the dark ground for the hero overlay, the dark band and the footer.
2. **Magenta is a signature, not a colour scheme.** It appears in small doses: the active nav underline, a short rule beside a key heading, icon accents in the dark band. It is never used for a large fill or for body text.
3. **Smaller text, bigger headings.** The gap between body and heading sizes widens, so hierarchy comes from scale.
4. **Every section gets a distinct pattern.** No two neighbouring sections share a layout. Photos, cards and icons are used where they help someone scan.
5. **Less copy.** Each section says one thing. Long paragraphs move to the inner pages or get cut.
6. **Still calm.** No gradients except the photo overlay, no entrance animations, no parallax, no glass. Hover states and one header transition only.

The banned list in [01_principles.md](../03_design-system/01_principles.md) still applies. Rule 4 there ("lists of services are rows, not cards") is replaced: services, sectors and values become cards with icons, because rows were what made the site feel empty.

## 3. Colour palette

All scales are built in OKLCH on the logo's hues. Contrast figures are on white unless noted.

### Navy (hue 260.5, from the logo)

| Step | Approx. hex | Use |
|---|---|---|
| 50 | `#F3F5FA` | `surface-subtle`: alternating light sections |
| 100 | `#E6EBF4` | hover fills, card borders on tinted grounds |
| 200 | `#CBD4E6` | dividers on tinted grounds |
| 400 | `#7C8DB3` | muted text on navy (check ≥ 4.5:1 against 900) |
| 600 | `#2B4A8A` | links on white, focus ring |
| 700 | `#1A3F8F`-ish (9.8:1) | primary hover |
| 800 | `#0B2A66` (13.7:1) | raised surfaces inside dark sections |
| **900** | **`#041A42` (17.1:1)** | **logo navy: `primary`, `surface-inverse`, footer, hero overlay** |
| 950 | darker than the logo | footer bottom bar only |

### Magenta (hue 357.8, from the logo)

| Step | Hex | Contrast | Use |
|---|---|---|---|
| 500 | `#E3057F` | 4.57 on white, 3.73 on navy | accent marks, icons and rules (non-text) |
| 600 | `#C40470` | 5.84 on white | the rare magenta text link on white, if needed |

### Neutrals

A cool grey tinted toward the navy hue: white page, `neutral-600` (about 7:1) for secondary text, `neutral-200` for hairlines. There's no pure black; body text is navy-tinted near-black.

### Semantic mapping (what components use)

| Token | v1 | v2 |
|---|---|---|
| `primary` | blue-600 `#4462EF` | navy-900 (logo navy) |
| `primary-hover` | blue-700 | navy-700 |
| `surface-inverse` | blue-950 `#141F4C` | navy-900 |
| `surface-subtle` / `surface-tint` | neutral-25 / blue-50 | navy-50 (one light ground, not two) |
| `accent-brand` (new) | — | magenta-500 |
| `ring` | blue-500 | navy-600, white on dark grounds |
| `Section tone="brand"` (bright blue band) | used for CTAs | **removed** |

## 4. Typography

- **Headings: General Sans** (Indian Type Foundry, via Fontshare, free for commercial use under the ITF Free Font License). It isn't on Fontsource, so we self-host the woff2 files in `public/fonts/` with `@font-face` and `font-display: swap`. We don't load from Fontshare's CDN (privacy, and one fewer outside request). Weights 500 and 600 only.
- **Body: DM Sans** stays (client choice, D20), at a smaller size.

Proposed scale (mobile → desktop). Phase 1 tests it on a specimen page before any page uses it.

| Token | Size | Weight | Use |
|---|---|---|---|
| `text-display` | 36 → 60px | 500, tracking −0.03em | home hero `h1` only |
| `text-h1` | 32 → 48px | 500 | inner page header `h1` |
| `text-h2` | 26 → 36px | 500 | section headings |
| `text-h3` | 18 → 20px | 500 | card titles |
| `text-lead` | 16 → 17px | 400 | one intro paragraph per section, at most |
| `text-base` | 15px | 400 | body |
| `text-sm` | 14px | 500 | **nav links**, buttons, meta |
| `text-xs` | 13px | 400 | footer legal line, captions |

## 5. Site shell

> **Revised 2026-11-27 (D34):** after review the header became a white island (rounded rectangle, always solid), the home hero a ~600px band without the practice-area bar, and a client marquee sits under it. The notes below are the first plan and are kept for history.

### Header (replaces the utility bar and the island)

- **One bar.** The utility bar goes. The phone number moves into the header (desktop, beside the button) and stays in the footer and the mobile menu.
- **Over a photo** (home hero and inner page headers): transparent, white logo (`logo-inverse.webp`), white 14px links, a white "Request a consultation" button.
- **After scrolling 40 px:** solid white with a hairline bottom border, the navy logo, navy links and a navy button. This is the only scripted transition on the site (150 ms colour change, removed under reduced motion).
- Logo at 36–40 px tall. Links are About, Services ▾, Our work and Contact. The active link gets a 2 px magenta underline.
- The Services menu stays, simplified: four pillars with their icon and one line each, plus "All services".
- Mobile: logo and a menu button. The sheet keeps the same links, plus call and WhatsApp buttons.

### Inner page header

A full-bleed photo with an even navy overlay (no left-to-right gradient). About 420 px tall on desktop, with breadcrumbs, an `h1` and a lead of one or two lines, content bottom-aligned. It is shared by every inner page except privacy and 404.

### Footer

- **Top:** a contact block on navy-800: "Talk to us about your next campaign", with three actions (Request a consultation, Call, WhatsApp). This replaces the bright-blue CTA band site-wide.
- **Main:** navy-900 with the white logo and a two-line description, then Company, Services and Contact (each contact line with its Remix icon).
- **Bottom bar:** © year, Reg. No., TIN and Privacy.

## 6. Pages

Sections are listed in order. "New" means a new block; everything else is restyled.

### Home (7 sections, down from 8)

1. **Hero.** Full-bleed press-conference photo with a navy overlay, at about 88vh capped near 760 px. Headline, a one-line sub, and two buttons (white solid, white outline). Pinned to the bottom edge of the hero is a **four-column practice-area bar** (new `ServiceQuickLinks`): icon, short name and arrow for each pillar. It is real navigation that gives the hero structure. On mobile it drops below the hero as a 2×2 grid.
2. **Who we are.** Split: heading, two short sentences and an "About us" link on one side; the research-team photo on the other. Under the text, three honest facts with icons (13 specialists, Kampala office, registered company). The large-numeral ledger is removed.
3. **Services.** Four **image cards** in a 2×2 grid (new `ServiceCard`): photo, pillar icon, title, one-line summary, three example services and "Explore". This replaces the hover-swap showcase.
4. **Why MCL.** A navy dark band: heading on the left; on the right the four advantages as icon plus title plus one line, in a 2×2 grid (new `FeatureGrid`). Icons use the magenta accent.
5. **How we work.** Four numbered steps on `surface-subtle` (a real sequence, so numbers are allowed). Kept on Home and Services only.
6. **Who we work with.** Four **sector cards** (new `SectorCard`) with a sector icon, client names and the scope line. A plain row of media-house names follows ("Placements in New Vision, Daily Monitor, The Observer…"), as text and not logos.
7. **Contact block.** This lives in the footer (see above).

### Services index

Header → the four pillars as **alternating image and text splits** (photo, icon, title, summary, the full service list as a two-column check list, "Explore") → How we work → footer contact block.

### Service pillar template (×4)

Header → overview split (two sentences and a photo) → **"What's included"**: each service as a small card with an icon and one line (new `ServiceItemGrid`, replacing `ServiceList`) → media network (Media relations only) → **FAQ** split, with the heading and a contact prompt on the left and the accordion on the right → **other practice areas**: three compact `ServiceCard`s → footer contact block.

### About

Header → story split (copy, photo, the three facts) → **purpose, vision, mission** as three cards with icons on `surface-subtle` → **values** as four icon items → **leadership**: compact cards with name and title (see question 4 on photos) → **credentials**: a two-column fact table in a bordered panel → footer contact block. The process section is removed from About.

### Our work

Header → sector cards, with scope shown → media network → footer contact block. Case studies stay Phase 2.

### Contact

Header → split: the form in a white card on `surface-subtle`, and beside it the contact methods with icons, hours and a "Get directions" link → credentials (compact). This page has no footer contact block, because it would repeat the page.

### Privacy and 404

Plain header without a photo, using the narrow prose container.

## 7. Component changes

To be mirrored in [03_components.md](../03_design-system/03_components.md) before each phase builds them.

| Action | Components |
|---|---|
| **New** | `ServiceQuickLinks`, `ServiceCard`, `FeatureGrid` (icon, title and text; reused for advantages, values and purpose), `SectorCard`, `ServiceItemGrid`, `FooterCta`, `FactList` (icon plus fact, used in the who-we-are split and on About) |
| **Rebuilt** | `SiteHeader` (transparent to solid), `MobileNav`, `SiteFooter`, `PageHeader`, `HomeHero`, `ProcessSteps`, `TeamGrid`, `CredentialsPanel`, `ContactDetails`, `FaqList` layout |
| **Variants** | `Button`: `inverse` (white solid) and `inverse-outline` kept; `shape="pill"` removed. `Section`: tones `default`, `subtle` and `inverse` only (`tint` and `brand` removed). |
| **Deleted** | `UtilityBar`, `LedgerStrip`, `IntroStatement`, `ServiceShowcase`, `ServiceDirectory` (replaced by `ServiceCard`), `ServiceList`, `AdvantagesGrid`, `ValuesList`, `PurposeStatements` (all three replaced by `FeatureGrid`), `CtaBand` (replaced by `FooterCta`), `ClientsBySector` (replaced by `SectorCard`) |
| **Content** | Add an `icon` key to advantages, values, purpose, sectors and each service in `app/content/`. Icons stay Remix line, mapped in one place like `PillarIcon`. Trim long copy. |

## 8. Phases

Each phase is one commit (or PR), passes `pnpm check`, updates `docs/CHECKLIST.md`, and ends with screenshots at 1440 and 390 px for review. **The next phase doesn't start until the review is approved.**

| # | Phase | Delivers | Review question |
|---|---|---|---|
| 1 | **Foundation** | Navy and magenta scales and the new semantic tokens; General Sans self-hosted; the new type scale; Button and Section variants; a dev-only `/styleguide` route (not prerendered, not in the sitemap) showing colours, type, buttons, a card and icons. Token, principle and decision docs updated (D27–D30). | Do the palette and type feel right before any page uses them? |
| 2 | **Shell** | Header (transparent to solid), Services menu, mobile nav, footer with the contact block, the new `PageHeader`. Utility bar removed. | Does the frame look premium on Home and one inner page? |
| 3 | **Home** | The seven sections above, built one at a time with a screenshot after each. | Section by section. |
| 4 | **Services** | Index and pillar template. | Check all four pillars. |
| 5 | **About and Our work** | | |
| 6 | **Contact, Privacy and 404** | | |
| 7 | **Clean-up and QA** | Delete retired components and unused CSS; remove Host Grotesk; check contrast on every ground, keyboard and focus, one `h1` per page and reduced motion; Lighthouse; check at 360, 390, 768, 1024 and 1440 px; final doc sync. | Ready to ship? |

## 9. Decisions needed before phase 1

1. **Magenta:** use it as a small accent (recommended), or keep the site navy-only?
2. **Body font:** keep DM Sans with General Sans headings (recommended, it honours D20), or General Sans for everything?
3. **Utility bar:** remove it and put the phone number in the header (recommended), or keep a slim top bar?
4. **Leadership photos:** can the client supply headshots? If not, we show name-and-title cards without placeholder squares.
