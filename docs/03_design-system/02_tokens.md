# Design tokens (v3 palette)

All values are defined once in `app/app.css`. Components use the **semantic** names, never the raw scales. Tailwind's default colour palette is switched off (`--color-*: initial`), so `text-gray-500` doesn't exist and can't creep in. Every token shows in the dev-only style guide at `/styleguide` (`npm run dev` only).

## Colour (D44)

Navy and orange, sampled from the client's reference: navy `#0F173D`, orange `#ED743B`, rust link `#B84416`, light ground `#F5F6FA`. It replaces the logo navy and magenta palette (D28). Magenta now lives only inside the logo. Contrast below is WCAG 2.2, measured on the hex values.

### How the colours are used

Like the reference: navy carries the structure, and orange shows up in every section in small, consistent roles, so the pages read as one system.

| Role | Colour | Where |
|---|---|---|
| Text, headings, quiet buttons | navy-900 | everywhere on light grounds |
| Dark bands | navy-900, cards on navy-800 | hero, `WhyMcl`, values, photo headers, footer |
| The main call to action | orange-500 fill, navy label | header button, hero, mobile menu. One per view |
| Marks | orange-600 (orange-400 on navy) | active nav bar, rules, ticks, footer icons, focus ring |
| Eyebrows, highlighted words | orange-700 (orange-400 on navy) | section eyebrows, the hero's second line |
| Icon circles | orange-100 fill, orange-600 icon | `IconBox`, Services menu |
| Tinted ground | orange-50 `#FFF4F0` (`surface-subtle`, set by `--tint`) | alternates with white sections |
| Cards | flip against their section | white on a tinted section, orange-50 on a white one, flat, no shadow (D51, D53) |
| Warm ground | orange-100 | the closing `FooterCta` panel, so pages don't end on two navy blocks |

Inside any `data-tone="inverse"` element, `brand-accent`, `brand-accent-strong` and `ring` switch to orange-400 automatically (base layer in `app.css`), so components need no dark-ground variant for them.

### Navy (OKLCH, hue 270.4)

| Step | Hex | On white | Use |
|---|---|---|---|
| 50 | `#F5F7FC` | — | `secondary`, `accent` (hover fills) |
| 100 | `#E9EEF9` | — | `surface-tint` |
| 200 | `#D5DCF1` | — | (12.67 on navy-900: text on navy if needed) |
| 300 | `#B4C0E2` | — | |
| 400 | `#8999CB` | 2.81 | |
| 500 | `#5E71AF` | 4.71 | |
| 600 | `#415395` | 7.25 | |
| 700 | `#2C3A74` | 10.69 | `primary-hover` |
| 800 | `#1E2958` | 13.88 | `surface-inverse-raised` |
| **900** | **`#0F173D`** | **17.35** | **`foreground`, `primary`, `surface-inverse`** |
| 950 | `#070C27` | 19.25 | (reserved) |

### Orange (OKLCH, hue 43.8)

| Step | Hex | On white | On navy-900 | Use |
|---|---|---|---|---|
| 50 | `#FFF4F0` | — | — | |
| 100 | `#FFE9E0` | — | — | `surface-accent` |
| 200 | `#FFD3C1` | — | — | text selection |
| 300 | `#FFAE8B` | — | — | |
| 400 | `#FA8753` | 2.43 | 7.15 | `cta-hover`; accent text, marks and ring on navy |
| **500** | **`#ED743B`** | 2.93 | 5.92 | **`cta`** (navy label 5.92:1; white fails at 2.93) |
| 600 | `#D65B1A` | 3.91 | 4.44 | `brand-accent`, `ring` (3.62 on neutral-50, 3.35 on orange-100) |
| 700 | `#B84416` | 5.42 | — | `brand-accent-strong` (5.02 on neutral-50, 4.64 on orange-100) |
| 800 | `#893A11` | 7.84 | — | |
| 900 | `#672B0E` | 10.89 | — | |

Orange-500 is a fill only. It is never text, and never a mark on white (2.93:1).

### Neutrals (tinted toward the navy hue)

| Step | Hex | On white | Use |
|---|---|---|---|
| 50 | `#F5F6FA` | — | `surface-subtle`, `muted` |
| 100 | `#EBEDF2` | — | |
| 200 | `#DFE1E8` | 1.31 | `border` hairlines |
| 300 | `#CACDD7` | — | |
| 450 | `#8D92A0` | 3.11 | `input` borders (meets 3:1) |
| 500 | `#6E7484` | 4.67 | (not on grey grounds) |
| 600 | `#575D6F` | 6.56 | `muted-foreground` (6.08 on neutral-50, 5.62 on orange-100) |
| 800 | `#2C3245` | 12.73 | |

### Semantic tokens (what components use)

| Token | Value | Use |
|---|---|---|
| `background` / `foreground` | white / navy-900 | page |
| `primary` / `primary-foreground` | navy-900 / white | default buttons, links |
| `primary-hover` | navy-700 | hover and pressed state |
| `cta` / `cta-foreground` / `cta-hover` | orange-500 / navy-900 / orange-400 | Button `variant="cta"`: the main call to action |
| `secondary` / `secondary-foreground` | navy-50 / navy-900 | secondary buttons |
| `accent` / `accent-foreground` | navy-50 / navy-900 | hover rows, menu highlights (shadcn's name; not the orange) |
| `brand-accent` | orange-600 (orange-400 on navy) | marks, icons, rules |
| `brand-accent-strong` | orange-700 (orange-400 on navy) | orange text |
| `muted` / `muted-foreground` | neutral-50 / neutral-600 | quiet fills, secondary text |
| `surface-subtle` | orange-50 (`--tint`) | the tinted section ground |
| `card` / `card-hover` | set by the section: tinted section → white / orange-100; white section → orange-50 / orange-100; navy section → raised navy | card fill and its hover fill. `Section` sets `data-tone`, and `app.css` flips `--card` from it, so a card never picks its own colour |
| `surface-tint` | `--tint` | same as `surface-subtle` |
| `surface-accent` | orange-100 | icon circles, the `FooterCta` panel |
| `surface-inverse` / `surface-inverse-foreground` | navy-900 / white | dark bands, photo headers, footer |
| `surface-inverse-raised` | navy-800 | cards inside navy sections |
| `border` | neutral-200 | dividers, card outlines |
| `input` | neutral-450 | form-control borders |
| `ring` | orange-600 (orange-400 on navy) | focus ring and focused input border |
| `whatsapp` | `#139948` (oklch 0.6 0.16 150) | the WhatsApp icon only (Contact row, closing panel button, mobile menu). A deeper step than WhatsApp's own `#25D366` (1.98:1 on white): this one holds 3.7:1 on white, 3.4:1 on orange-50 and 3.2:1 on orange-100 |
| `destructive` / `success` / `warning` | red / green / amber | form states |

White text on navy uses opacity steps: `/75` for secondary text and `/60` for borders.

## Typography: General Sans and DM Sans

- `font-heading`: **General Sans** (ITF, Fontshare, ITF Free Font License). It's self-hosted from `app/assets/fonts/general-sans/` as the official variable woff2, **unmodified**: the licence forbids subsetting or converting it. It's used for `h1` to `h4` and anything set in `text-display`, `text-h1`, `text-h2` or `text-h3`; the base layer applies it.
- `font-sans`: **DM Sans** (Fontsource) for body copy, leads, nav, buttons and labels. It's the default on `html`.

Weights (D49): **300** (DM Sans Light) for body copy, leads and captions, set once on `body`. **500** for every heading (display, h1, h2, h3, h4, card titles), nav, buttons and labels. Nothing heavier.

Fluid sizes scale between a 360px and a 1440px viewport.

| Token | Size (mobile → desktop) | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `text-display` | `clamp(2.25rem, 1.75rem + 2.222vw, 3.75rem)` (36→60px) | 1.04 | −0.03em | 500 | home hero `h1` only |
| `text-h1` | `clamp(2rem, 1.667rem + 1.481vw, 3rem)` (32→48px) | 1.08 | −0.025em | 500 | inner page `h1` |
| `text-h2` | `clamp(1.75rem, 1.458rem + 1.296vw, 2.625rem)` (28→42px) | 1.12 | −0.02em | 500 | section headings |
| `text-title` | `clamp(1.375rem, 1.25rem + 0.556vw, 1.75rem)` (22→28px) | 1.2 | −0.015em | 500 | large card titles: the featured `ServiceBento` cards. Always a clear step below the section `h2` |
| `text-h3` | `clamp(1.125rem, 1.083rem + 0.185vw, 1.25rem)` (18→20px) | 1.3 | −0.01em | 500 | **every card title**: any item on a card surface or with an icon or photo (service, sector, case-study, insight, feature, team, service-list cards) |
| `text-h4` | `1.125rem` (18px) | 1.35 | −0.01em | 500 | titles of plain list rows: process steps, FAQ questions, the media-house names. Never on a card |
| `text-lead` | `clamp(1rem, 0.979rem + 0.093vw, 1.0625rem)` (16→17px) | 1.6 | 0 | 300 | one intro paragraph per section, at most |
| `text-base` | 0.9375rem (15px) | 1.65 | 0 | 300 | **all running text**: paragraphs, card descriptions, list items inside cards, FAQ answers, a card's closing sentence |
| `text-sm` | 0.875rem (14px) | 1.5 | 0 | 300/500 | **UI chrome only**: buttons, form labels, labels above values, breadcrumbs, eyebrows, bylines, footer text. Not a sentence a visitor reads as content |
| `text-xs` | 0.8125rem (13px) | 1.45 | 0 | 300 | captions, the footer legal line |

Rules:

- Size follows role, not convenience (D48). A sentence is `text-base` (15px). Chrome is `text-sm` (14px). Don't reach for `text-sm` to make a description "quieter"; use `text-muted-foreground`.
- One title size per kind of thing: cards 20px (`text-h3`), list rows 18px (`text-h4`), the featured card 28px (`text-title`). The same practice-area title is the same size wherever it appears.
- Never put a size and the `font-medium` utility on a heading: the base rule sets heading weight with a plain `font-weight`, so the size token's own weight applies.
- Every size in the scale is registered in `app/lib/utils.ts`, so `cn()` resolves conflicts between sizes correctly.
- Headings use `text-wrap: balance`. Paragraphs use `text-wrap: pretty`.
- Prose is capped at `max-w-prose` (about 65ch).
- Use `tabular-nums` wherever digits line up.

## Spacing and layout

| Token | Value | Use |
|---|---|---|
| Base unit | 4px (Tailwind default) | all spacing |
| `--container-site` | 76rem (1216px) | `<Container>` default |
| `--container-narrow` | 46rem (736px) | prose pages, forms |
| `--gutter` | `clamp(1rem, 4vw, 2rem)` | container side padding (16→32px) |
| `--section-y` | `clamp(4rem, 3rem + 4vw, 7rem)` | `<Section>` vertical padding (64→112px) |
| `--section-y-compact` | `clamp(2.5rem, 2rem + 2vw, 4rem)` | strips and bands |
| Grid | 12 columns, gap `1.5rem` mobile, `2rem` desktop | page layouts |
| Breakpoints | `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 | Tailwind defaults |

`Section` tones: `default` (white), `subtle` (neutral-50) and `inverse` (navy-900). The v1 `tint` and `brand` tones were removed; raised navy (`surface-inverse-raised`) is used only by `FooterCta`.

## Radius

Tight corners (D45), after the client's reference. Tailwind's default radii are switched off (`--radius-*: initial`), so `rounded-2xl` and larger don't exist.

| Class | Value | Use |
|---|---|---|
| `rounded-sm` | 2px | focus outlines around text links |
| `rounded-md` | 4px | buttons, inputs, selects, badges, nav links, chips |
| `rounded-lg` | 6px | cards, images, menus, map frame |
| `rounded-xl` | 8px | the island header and the closing `FooterCta` panel |
| `rounded-full` | circle | icon badges (`IconBox`), round icon-only buttons and thin accent rules. Never a button with a text label |

## Elevation

| Token | Value | Use |
|---|---|---|
| `shadow-overlay` | `0 8px 24px oklch(0.223 0.073 270.4 / 0.12)` | dropdowns, sheet, dialog |
| (none) | — | cards are flat: they sit on a contrasting ground instead of casting a shadow (D51). Shadows are for things that float over content only |

## Motion

| Token | Value |
|---|---|
| fast | 150ms (hover, colour) |
| `animate-marquee` | 48s linear, infinite: the home client strip. `marquee-fade` masks its edges; `pause-on-hover` stops it. Off under reduced motion. |
| base | 250ms (menus, accordions) |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` |

The home hero's orange line rotates through phrases every 2.8s with a 500ms slide and fade (`RotatingText`); it doesn't start under reduced motion. Everything else is cut to near zero under `prefers-reduced-motion: reduce`.

## Focus

`outline: 2px solid var(--ring); outline-offset: 2px;` on `:focus-visible`, applied globally in the base layer. The ring is orange: orange-600 on light grounds (3.6:1 or more), orange-400 inside `data-tone="inverse"` (7.15:1). Components never remove it.
