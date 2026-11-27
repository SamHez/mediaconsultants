# Component inventory

**This is the single list of components the site is built from.** Before building anything, look here. If what you need isn't listed, add a row first, then build it. When a component is finished, set its status to ✅.

Status: ⬜ not started · 🟨 in progress · ✅ done

## Layer 1: `components/ui/` (shadcn primitives)

Added with `pnpm dlx shadcn@latest add <name>`. Swap any lucide icon imports for Remix Icon right after adding (see the mapping at the end of this file).

| Component | Variants and notes | Used by | Status |
|---|---|---|---|
| `button` | variant: `default` (primary), `secondary`, `outline`, `ghost`, `link`, `inverse` (white, on navy grounds and photo headers), `inverse-outline`. size: `sm`, `default`, `lg`, `icon`. Links styled as buttons use the Base UI `render` prop: `<Button render={<Link to="/contact" />}>`. | everywhere | ✅ |
| `badge` | `default`, `secondary`, `outline` | case study tags, sector labels | ✅ |
| `input` | 44px tall on mobile | contact form | ✅ |
| `textarea` | | contact form | ✅ |
| `label` | | contact form | ✅ |
| `field` | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup` | contact form | ✅ |
| `native-select` | Native `<select>` for "Service of interest". Better on phones than a custom select. | contact form | ✅ |
| `navigation-menu` | Desktop Services dropdown | SiteHeader | ✅ |
| `sheet` | `side="right"`, for mobile navigation | MobileNav | ✅ |
| `accordion` | `type="single" collapsible` | FAQ on service pages | ✅ |
| `separator` | | footer, lists | ✅ |
| `alert` | `default`, `destructive`, plus a `success` variant we add | form status | ✅ |

Don't add `card`, `carousel`, `dialog`, `tooltip` or `sonner` unless a page spec calls for them.

## Layer 2: `components/layout/`

| Component | Props | Purpose | Status |
|---|---|---|---|
| `Container` | `size: "site" \| "narrow"` | Max width and side gutter. Every section's content sits in one. | ✅ |
| `Section` | `tone: "default" \| "subtle" \| "inverse" \| "brand"` (`brand` is navy-800, kept until phase 2; `tint` removed, D28), `spacing: "default" \| "compact" \| "none"`, plus `id` and `aria-labelledby` | Vertical rhythm and background for every page section | ✅ |
| `SiteHeader` | — | Floating island (D21): a rounded, translucent, blurred bar inset from the window edges and pinned on scroll. Logo, pill nav links with the Services mega-menu, pill "Request a consultation" button. | ✅ |
| `MobileNav` | — | Sheet with nav links, phone and WhatsApp | ✅ |
| `SiteFooter` | — | Link columns, contact details, registration and TIN, copyright | ✅ |
| `SkipLink` | — | "Skip to content". The first focusable element on every page. | ✅ |
| `Breadcrumbs` | `items` | Inner pages. Also feeds the BreadcrumbList JSON-LD. | ✅ |

## Layer 3: `components/shared/`

| Component | Props | Purpose | Status |
|---|---|---|---|
| `Logo` | `tone: "default" \| "inverse"` | Placeholder mark plus the company name ("Media Consultants", "Limited · Kampala") until the final SVG arrives | ✅ |
| `SectionHeading` | `title`, `lead?`, `align: "start" \| "split"`, `action?`, `as: "h1" \| "h2"` | The standard heading block for every section | ✅ |
| `PageHeader` | `breadcrumbs`, `title`, `lead`, `photo?`, `actions?` | Top of every inner page. With `photo` it is a full-width banner behind the floating header, under a `surface-inverse` overlay with white text (D26). Without it, a plain header (privacy). | ✅ |
| `ArrowLink` | `href`, `external?` | Text link with an arrow that nudges on hover. Uses a different arrow for external links. | ✅ |
| `CheckList` | `items` | Short trust points, such as those under the hero | ✅ |
| `ResponsiveImage` | `src`, `alt`, `ratio`, `priority?`, `sizes` | The only way pages render images | ✅ |
| `Prose` | `children` | Long text, used for privacy and Insights posts | ✅ |
| `UtilityBar` | — | Navy bar above the header: address, opening hours, phone and WhatsApp. Hidden below `md`. | ✅ |
| `PillarIcon` | `name` | The icon for one of the four practice areas. | ✅ |
| `ButtonLink` | `href`, `external?`, plus every Button prop | A Button that renders a router `Link` (or a plain anchor for `tel:`, `mailto:` and outside URLs). Use it for every link that looks like a button. | ✅ |
| `ContactMethod` | `icon`, `label`, `value`, `href?`, `external?` | Phone, email, WhatsApp, address and hours | ✅ |

## Layer 4: `components/blocks/` (page sections)

Blocks take content through props, so they're reusable across pages.

| Block | Contents | Pages | Status |
|---|---|---|---|
| `LedgerStrip` | Four true facts as large numerals: team size, practice areas, sectors, registration number | Home | ✅ |
| `IntroStatement` | One large two-tone statement and a wide photograph | Home | ✅ |
| `ServiceShowcase` | The four practice areas as large-type rows with a photo that swaps on hover or focus (wide screens) | Home | ✅ |
| `HomeHero` | Full-bleed photo background with a `surface-inverse` overlay, white display `h1`, lead and two buttons. Pulled up behind the floating header. | Home | ✅ |
| `MediaNetworkStrip` | "Placements across" plus media-house names or logos | Home, Media Relations | ✅ |
| `IntroSplit` | SectionHeading and copy on one side, image on the other. `reverse` prop. | Home, About | ✅ |
| `ServiceDirectory` | The 4 pillars as full-width rows: title, summary, 3 key services, ArrowLink. Directory style, not cards. | Home, Services | ✅ |
| `ServiceList` | Every service in a pillar, as name and description pairs in two columns | Service pillar pages | ✅ |
| `ProcessSteps` | The 4 steps with large pale numerals on a line with dot markers (two columns, then one, on small screens) | Home, Services, About | ✅ |
| `AdvantagesGrid` | Sticky heading on the left, the 4 points as title and description rows on the right | Home, About | ✅ |
| `ClientsBySector` | Sector label and client names set large. `tone="inverse"` for the navy band. Splits "Name (detail)" into a name and a detail line. | Home, Our Work | ✅ |
| `CaseStudyCard` / `CaseStudyGrid` | Image, sector badge, client, one-line outcome | Home, Our Work, pillar pages (Phase 2) | ⬜ |
| `ValuesList` | The 4 core values with a one-line meaning each | About | ✅ |
| `PurposeStatements` | Purpose, vision and mission | About | ✅ |
| `TeamGrid` | Photo (or initials fallback), name, title | About | ✅ |
| `CredentialsPanel` | Legal name, registration number, TIN, business classification, team size, capability statement link | About, Contact | ✅ |
| `FaqList` | Accordion of questions and answers | Service pillar pages | ✅ |
| `CtaBand` | Heading, one line, two actions on the raised navy band (replaced by `FooterCta` in phase 2). `size="large"` sets the title at display size (home only) and adds the phone number. | Every page except Contact | ✅ |
| `ContactForm` | All form fields (see the Contact spec), validation, honeypot, status messages | Contact | ✅ |
| `ContactDetails` | A ContactMethod list and a link to Google Maps | Contact | ✅ |
| `TestimonialGrid` | Phase 2 | Home | ⬜ |
| `InsightsGrid` | Phase 2 | Home, Insights | ⬜ |

## Icons

`components.json` sets `iconLibrary` to `remixicon`, so `shadcn add` writes Remix Icon imports for you (for example `RiArrowDownSLine` in the accordion). Check each generated file for a stray `lucide-react` import. Our own code imports from `@remixicon/react` directly.

Structured data is not a component: `buildMeta()` in `app/lib/seo.ts` emits the JSON-LD for every page, so there is no `JsonLd` component.

## Retired from the home page

`MediaNetworkStrip` and `IntroSplit` are no longer used on Home. `MediaNetworkStrip` still appears on Our Work and Media Relations. `ServiceDirectory` is still used on Services and the pillar pages until those pages get their design pass.
