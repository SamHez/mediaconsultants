# Design tokens

All values are defined once in `app/app.css`. Components use the **semantic** names (left columns below), never the raw scale. Tailwind's default colour palette is switched off (`--color-*: initial`), so `text-gray-500` doesn't exist and can't creep in.

Contrast ratios were measured against white (`#FFFFFF`) and meet WCAG 2.2 AA.

## Colour

### Brand blue scale (OKLCH, hue 269.1)

| Step | OKLCH | Hex | On white |
|---|---|---|---|
| 50 | `oklch(0.975 0.011 269.1)` | `#F4F7FF` | — |
| 100 | `oklch(0.945 0.026 269.1)` | `#E6EDFF` | — |
| 200 | `oklch(0.895 0.050 269.1)` | `#CFDCFF` | — |
| 300 | `oklch(0.820 0.089 269.1)` | `#ACC2FF` | — |
| 400 | `oklch(0.720 0.144 269.1)` | `#809FFF` | 2.52 |
| 500 | `oklch(0.635 0.195 269.1)` | `#5C7EFF` | 3.57 (focus ring) |
| **600** | `oklch(0.559 0.214 269.1)` | **`#4462EF`** | **4.95 (primary)** |
| 700 | `oklch(0.480 0.190 269.1)` | `#354DC7` | 6.91 (hover) |
| 800 | `oklch(0.405 0.155 269.1)` | `#293D9B` | 9.40 |
| 900 | `oklch(0.340 0.120 269.1)` | `#203075` | 12.06 |
| 950 | `oklch(0.260 0.085 269.1)` | `#141F4C` | 15.79 (inverse surface) |

### Neutral scale (slightly blue-tinted grey)

| Step | Hex | On white | Typical use |
|---|---|---|---|
| 0 | `#FFFFFF` | — | page background |
| 25 | `#F9FAFD` | — | subtle section background |
| 50 | `#F4F5F8` | — | muted fills |
| 100 | `#EAEBEE` | — | hover fills |
| 200 | `#DEDFE2` | 1.33 | hairline borders |
| 400 | `#9EA1A9` | 2.58 | disabled text only |
| 450 | `#8F929A` | 3.11 | input borders (meets 3:1) |
| 600 | `#585B62` | 6.80 | secondary text |
| 800 | `#2A2E38` | 13.58 | strong secondary text |
| 900 | `#171A24` | 17.36 | body and heading text |

### Semantic tokens (what components use)

| Token | Value | Use |
|---|---|---|
| `background` / `foreground` | white / neutral-900 | page |
| `surface-subtle` | neutral-25 | alternating sections |
| `surface-tint` | blue-50 | highlighted sections, active nav |
| `surface-inverse` / `surface-inverse-foreground` | blue-950 / white | footer, dark bands |
| `muted` / `muted-foreground` | neutral-50 / neutral-600 | quiet fills, secondary text |
| `primary` / `primary-foreground` | blue-600 / white | main buttons, links, key emphasis |
| `primary-hover` | blue-700 | hover and pressed state |
| `secondary` / `secondary-foreground` | blue-50 / blue-800 | secondary buttons |
| `accent` / `accent-foreground` | blue-50 / blue-700 | hover rows, menu highlights |
| `border` | neutral-200 | dividers, card outlines |
| `input` | neutral-450 | form-control borders |
| `ring` | blue-500 | focus ring |
| `destructive` | `oklch(0.55 0.200 27)` · `#CC2827` (5.38) | errors |
| `success` | `oklch(0.52 0.130 150)` · `#1D7D3E` (5.18) | form sent |
| `warning` | `oklch(0.55 0.119 70)` · `#9D6300` (4.98) | notices |

## Typography: DM Sans and Host Grotesk

Two variable families, both self-hosted (D20):

- `font-sans`: **DM Sans**, for body copy, leads, labels, nav and buttons. It's the default on `html`.
- `font-heading`: **Host Grotesk**, for `h1` to `h4` and for anything set in `text-display`, `text-h1`, `text-h2` or `text-h3`, even on a `dt`, `dd` or `span`. The base layer applies it, so components don't add `font-heading` by hand.

Use **400** (body, nav links) and **500** (headings, labels, buttons) only. No 600 or bold anywhere except the placeholder wordmark (D22).

Fluid sizes scale between a 360px and a 1440px viewport.

| Token | Size | Line height | Tracking | Weight | Use |
|---|---|---|---|---|---|
| `text-display` | `clamp(2.125rem, 1.75rem + 1.67vw, 3.25rem)` (34→52px) | 1.05 | −0.03em | 500 | Home hero `h1`, large CTA band |
| `text-h1` | `clamp(1.875rem, 1.67rem + 0.93vw, 2.5rem)` (30→40px) | 1.1 | −0.025em | 500 | Inner page `h1`, stat figures |
| `text-h2` | `clamp(1.5rem, 1.375rem + 0.56vw, 1.875rem)` (24→30px) | 1.15 | −0.02em | 500 | Section headings |
| `text-h3` | `clamp(1.125rem, 1.08rem + 0.19vw, 1.25rem)` (18→20px) | 1.3 | −0.01em | 500 | Card and row titles |
| `text-lead` | `clamp(1.0625rem, 1.04rem + 0.1vw, 1.125rem)` (17→18px) | 1.6 | 0 | 400 | Intro paragraphs |
| `text-base` | 1rem (16px) | 1.65 | 0 | 400 | Body |
| `text-sm` | 0.875rem (14px) | 1.5 | 0 | 400/500 | Meta, captions, nav |
| `text-label` | 0.8125rem (13px) | 1.3 | 0.08em, uppercase | 500 | Form labels on dense UI |

Rules:

- Headings use `text-wrap: balance`. Paragraphs use `text-wrap: pretty`.
- Prose is capped at `max-w-prose` (about 65ch).
- Use `tabular-nums` wherever digits line up (registration numbers, phone numbers in tables).

## Spacing and layout

| Token | Value | Use |
|---|---|---|
| Base unit | 4px (Tailwind default) | all spacing |
| `--container-site` | 76rem (1216px) | `<Container>` default |
| `--container-narrow` | 46rem (736px) | prose pages, forms |
| `--gutter` | `clamp(1rem, 4vw, 2rem)` | container side padding (16→32px) |
| `--section-y` | `clamp(4rem, 3rem + 4vw, 7.5rem)` | `<Section>` vertical padding (64→120px) |
| `--section-y-compact` | `clamp(2.5rem, 2rem + 2vw, 4rem)` | strips and bands |
| Grid | 12 columns, gap `1.5rem` mobile, `2rem` desktop | page layouts |
| Breakpoints | `sm` 640 · `md` 768 · `lg` 1024 · `xl` 1280 | Tailwind defaults |

## Radius

`--radius: 0.5rem`. Using the shadcn calculation, `rounded-sm` is 4px (badges, inputs on dense UI), `rounded-md` is 6px (buttons, inputs), `rounded-lg` is 8px (cards, images) and `rounded-xl` is 12px (sheets, dialogs). Nothing larger, and no pills except badges and the island header (D21): the bar, its links, and buttons inside it with `shape="pill"`.

## Elevation

| Token | Value | Use |
|---|---|---|
| `shadow-overlay` | `0 8px 24px oklch(0.22 0.02 269 / 0.12)` | dropdowns, sheet, dialog |
| (none) | — | cards and sections use borders instead |

## Motion

| Token | Value |
|---|---|
| `--duration-fast` | 150ms (hover, colour) |
| `--duration-base` | 250ms (menus, accordions) |
| `--duration-slow` | 450ms (hero reveal) |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` |

Every animation sits inside `@media (prefers-reduced-motion: no-preference)`.

## Focus

`outline: 2px solid var(--ring); outline-offset: 2px;` on `:focus-visible`, applied globally in the base layer. Components never remove it.

## `app/app.css` scaffold

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "@fontsource-variable/host-grotesk";
@import "@fontsource-variable/dm-sans";

@theme {
  --color-*: initial;                 /* turn off Tailwind's default palette */
  --font-sans: "DM Sans Variable", ui-sans-serif, system-ui, sans-serif;
  --font-heading: "Host Grotesk Variable", ui-sans-serif, system-ui, sans-serif;

  --text-display: clamp(2.125rem, 1.75rem + 1.67vw, 3.25rem);
  --text-display--line-height: 1.05;
  --text-display--letter-spacing: -0.03em;
  --text-h1: clamp(1.875rem, 1.67rem + 0.93vw, 2.5rem);
  --text-h1--line-height: 1.1;
  --text-h1--letter-spacing: -0.025em;
  --text-h2: clamp(1.5rem, 1.375rem + 0.56vw, 1.875rem);
  --text-h2--line-height: 1.15;
  --text-h2--letter-spacing: -0.02em;
  --text-h3: clamp(1.125rem, 1.08rem + 0.19vw, 1.25rem);
  --text-h3--line-height: 1.3;
  --text-h3--letter-spacing: -0.01em;
  --text-lead: clamp(1.0625rem, 1.04rem + 0.1vw, 1.125rem);
  --text-lead--line-height: 1.6;
  --text-label: 0.8125rem;
  --text-label--line-height: 1.3;
  --text-label--letter-spacing: 0.08em;

  --container-site: 76rem;
  --container-narrow: 46rem;
  --ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);
}

:root {
  /* raw scales */
  --blue-50: oklch(0.975 0.011 269.1);
  --blue-500: oklch(0.635 0.195 269.1);
  --blue-600: oklch(0.559 0.214 269.1);
  --blue-700: oklch(0.480 0.190 269.1);
  --blue-800: oklch(0.405 0.155 269.1);
  --blue-950: oklch(0.260 0.085 269.1);
  --neutral-25: oklch(0.985 0.004 269.1);
  --neutral-50: oklch(0.970 0.004 269.1);
  --neutral-200: oklch(0.905 0.004 269.1);
  --neutral-450: oklch(0.660 0.012 269.1);
  --neutral-600: oklch(0.470 0.012 269.1);
  --neutral-900: oklch(0.220 0.020 269.1);

  /* semantic (shadcn names plus our own) */
  --background: oklch(1 0 0);
  --foreground: var(--neutral-900);
  --card: oklch(1 0 0);
  --card-foreground: var(--neutral-900);
  --popover: oklch(1 0 0);
  --popover-foreground: var(--neutral-900);
  --primary: var(--blue-600);
  --primary-foreground: oklch(1 0 0);
  --primary-hover: var(--blue-700);
  --secondary: var(--blue-50);
  --secondary-foreground: var(--blue-800);
  --muted: var(--neutral-50);
  --muted-foreground: var(--neutral-600);
  --accent: var(--blue-50);
  --accent-foreground: var(--blue-700);
  --destructive: oklch(0.55 0.200 27);
  --success: oklch(0.52 0.130 150);
  --warning: oklch(0.55 0.119 70);
  --border: var(--neutral-200);
  --input: var(--neutral-450);
  --ring: var(--blue-500);
  --surface-subtle: var(--neutral-25);
  --surface-tint: var(--blue-50);
  --surface-inverse: var(--blue-950);
  --surface-inverse-foreground: oklch(1 0 0);
  --radius: 0.5rem;
  --gutter: clamp(1rem, 4vw, 2rem);
  --section-y: clamp(4rem, 3rem + 4vw, 7.5rem);
  --section-y-compact: clamp(2.5rem, 2rem + 2vw, 4rem);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary-hover: var(--primary-hover);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-success: var(--success);
  --color-warning: var(--warning);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-surface-subtle: var(--surface-subtle);
  --color-surface-tint: var(--surface-tint);
  --color-surface-inverse: var(--surface-inverse);
  --color-surface-inverse-foreground: var(--surface-inverse-foreground);
  --color-white: oklch(1 0 0);
  --color-transparent: transparent;
  --color-current: currentColor;
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
}
```

This scaffold is the target. When `shadcn init` writes its own CSS, merge it into this structure rather than keeping both.
