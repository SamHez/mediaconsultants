# Design tokens (v2)

All values are defined once in `app/app.css`. Components use the **semantic** names, never the raw scales. Tailwind's default colour palette is switched off (`--color-*: initial`), so `text-gray-500` doesn't exist and can't creep in.

v2 (D28, D29) replaced the periwinkle blue `#4462EF` and Host Grotesk with a palette taken from the logo and General Sans headings. You can see every token in the dev-only style guide at `/styleguide` (`pnpm dev` only).

## Colour

Contrast was measured with WCAG 2.2 formulas.

### Navy (OKLCH, hue 260.5, from the logo)

| Step | OKLCH | Hex | On white | On navy-900 | Use |
|---|---|---|---|---|---|
| 50 | `oklch(0.974 0.008 260.5)` | `#F3F7FC` | — | 15.85 | `surface-subtle`, `secondary`, `accent` |
| 100 | `oklch(0.945 0.016 260.5)` | `#E7EDF8` | — | 14.51 | |
| 200 | `oklch(0.89 0.03 260.5)` | `#D0DCEF` | — | 12.31 | text selection |
| 300 | `oklch(0.8 0.05 260.5)` | `#ACBFDF` | — | 9.15 | |
| 400 | `oklch(0.68 0.075 260.5)` | `#7E99C7` | 2.89 | 5.90 | muted text on navy, if needed |
| 500 | `oklch(0.56 0.105 260.5)` | `#5074B2` | 4.69 | 3.64 | focus `ring` on light grounds |
| 600 | `oklch(0.46 0.125 260.5)` | `#2C559D` | 7.26 | — | |
| 700 | `oklch(0.37 0.12 260.5)` | `#163C7E` | 10.60 | — | `primary-hover` |
| 800 | `oklch(0.3 0.105 260.5)` | `#0A2A61` | 13.85 | — | `surface-inverse-raised` |
| **900** | `oklch(0.229 0.081 260.5)` | **`#041A42`** | **17.05** | — | **logo navy: `primary`, `surface-inverse`** |
| 950 | `oklch(0.18 0.06 260.5)` | `#03102B` | 18.87 | — | (reserved) |

### Magenta (from the logo)

| Step | OKLCH | Hex | On white | On navy-900 | Use |
|---|---|---|---|---|---|
| 500 | `oklch(0.596 0.241 357.8)` | `#E3067F` | 4.57 | 3.73 | `brand-accent`: marks, rules and icons only |
| 600 | `oklch(0.535 0.217 356.6)` | `#C40470` | 5.84 | — | `brand-accent-strong`: the rare magenta text on white |

Magenta is never a large fill, a button or body text. On navy it passes 3:1 and is fine for icons and rules, but it isn't text-safe there.

### Neutrals (tinted toward the navy hue)

| Step | Hex | On white | Use |
|---|---|---|---|
| 25 | — | — | (reserved) |
| 50 | — | — | `muted` fills |
| 100 | — | — | hover fills |
| 200 | `#DDE0E4` | 1.32 | `border` hairlines |
| 450 | `#8D929B` | 3.13 | `input` borders (meets 3:1) |
| 600 | `#555B65` | 6.84 | `muted-foreground` |
| 800 | — | — | strong secondary text |
| 900 | `#0E1624` | 18.12 | `foreground`: body and heading text |

### Semantic tokens (what components use)

| Token | Value | Use |
|---|---|---|
| `background` / `foreground` | white / neutral-900 | page |
| `primary` / `primary-foreground` | navy-900 / white | main buttons, links, key emphasis |
| `primary-hover` | navy-700 | hover and pressed state |
| `secondary` / `secondary-foreground` | navy-50 / navy-900 | secondary buttons |
| `accent` / `accent-foreground` | navy-50 / navy-900 | hover rows, menu highlights |
| `brand-accent` | magenta-500 | active nav underline, short rules, icons on navy |
| `brand-accent-strong` | magenta-600 | magenta text on white (rare) |
| `muted` / `muted-foreground` | neutral-50 / neutral-600 | quiet fills, secondary text |
| `surface-subtle` | navy-50 | the one light section ground |
| `surface-inverse` / `surface-inverse-foreground` | navy-900 / white | hero overlay, dark bands, footer |
| `surface-inverse-raised` | navy-800 | raised cards inside navy sections |
| `surface-accent` | magenta-50 | the one pale accent card in the home hero (D35) |
| `border` | neutral-200 | dividers, card outlines |
| `input` | neutral-450 | form-control borders |
| `ring` | navy-500 (white on `inverse` and `brand` grounds) | focus ring |
| `destructive` / `success` / `warning` | unchanged from v1 | form states |

White text on navy uses opacity steps: `/75` for secondary text (9.9:1) and `/60` for borders.

## Typography: General Sans and DM Sans

- `font-heading`: **General Sans** (ITF, Fontshare, ITF Free Font License). It's self-hosted from `app/assets/fonts/general-sans/` as the official variable woff2, **unmodified**: the licence forbids subsetting or converting it. It's used for `h1` to `h4` and anything set in `text-display`, `text-h1`, `text-h2` or `text-h3`; the base layer applies it.
- `font-sans`: **DM Sans** (Fontsource) for body copy, leads, nav, buttons and labels. It's the default on `html`.

Weights: **400** for body and **500** for headings, nav, buttons and labels. Avoid 600 or bold.

Fluid sizes scale between a 360px and a 1440px viewport.

| Token | Size (mobile → desktop) | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `text-display` | `clamp(2.25rem, 1.75rem + 2.222vw, 3.75rem)` (36→60px) | 1.04 | −0.03em | 500 | home hero `h1` only |
| `text-h1` | `clamp(2rem, 1.667rem + 1.481vw, 3rem)` (32→48px) | 1.08 | −0.025em | 500 | inner page `h1` |
| `text-h2` | `clamp(1.625rem, 1.417rem + 0.926vw, 2.25rem)` (26→36px) | 1.12 | −0.02em | 500 | section headings |
| `text-h3` | `clamp(1.125rem, 1.083rem + 0.185vw, 1.25rem)` (18→20px) | 1.3 | −0.01em | 500 | card and item titles |
| `text-h4` | `1.125rem` (18px) | 1.35 | −0.01em | 500 | card and list titles one step below h3 (sector cards, process steps, service cards) |
| `text-lead` | `clamp(1rem, 0.979rem + 0.093vw, 1.0625rem)` (16→17px) | 1.6 | 0 | 400 | one intro paragraph per section, at most |
| `text-base` | 0.9375rem (15px) | 1.65 | 0 | 400 | body |
| `text-sm` | 0.875rem (14px) | 1.5 | 0 | 400/500 | nav links, buttons, meta |
| `text-xs` | 0.8125rem (13px) | 1.45 | 0 | 400 | captions, the footer legal line |
| `text-label` | 0.8125rem (13px) | 1.3 | 0.08em, uppercase | 500 | form labels on dense UI. Not an eyebrow (D24). |

Rules:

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

`Section` tones: `default` (white), `subtle` (navy-50) and `inverse` (navy-900). The v1 `tint` and `brand` tones were removed; raised navy (`surface-inverse-raised`) is used only by `FooterCta`.

## Radius

`--radius: 0.5rem`: `rounded-sm` 4.8px, `rounded-md` 6.4px (buttons, inputs), `rounded-lg` 8px (cards, images) and `rounded-xl` 11.2px (sheets, dialogs). No pills except badges. The island header uses `rounded-xl` (D34); the button `shape="pill"` variant is gone. Cards use Tailwind's `rounded-2xl` (16px) and the call-to-action panel `rounded-3xl` (24px), after Flux (D35).

## Elevation

| Token | Value | Use |
|---|---|---|
| `shadow-overlay` | `0 8px 24px oklch(0.229 0.081 260.5 / 0.12)` | dropdowns, sheet, dialog |
| (none) | — | cards and sections use borders instead |

## Motion

| Token | Value |
|---|---|
| fast | 150ms (hover, colour) |
| `animate-marquee` | 48s linear, infinite: the home client strip. `marquee-fade` masks its edges; `pause-on-hover` stops it. Off under reduced motion. |
| base | 250ms (menus, accordions) |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` |

There are no entrance animations. Everything is cut to near zero under `prefers-reduced-motion: reduce`.

## Focus

`outline: 2px solid var(--ring); outline-offset: 2px;` on `:focus-visible`, applied globally in the base layer. Inside `data-tone="inverse"` (dark sections, the footer, and the header while it is transparent) the outline turns white. Components never remove it.
