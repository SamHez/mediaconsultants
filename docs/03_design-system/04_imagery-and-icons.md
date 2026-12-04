# Imagery and icons

## Icons: Remix Icon

- Package: `@remixicon/react`. Import each icon by name, for example `import { RiPhoneLine } from "@remixicon/react"`, so only the icons used are bundled.
- **Line style only** (`…Line`). Use `…Fill` only for a selected or active state.
- Sizes: `size-4` (16px) inline with small text, `size-5` (20px) default, `size-6` (24px) in headings or contact methods. Nothing else.
- Colour is always `currentColor`, inherited from the text token.
- Decorative icons get `aria-hidden="true"`. Icons that carry meaning get a label.
- Icons support text. They're never decoration on their own, and never sit in a tinted circle on every card.

### Standard icon set

| Meaning | Icon |
|---|---|
| Next or go | `RiArrowRightLine` |
| External link | `RiArrowRightUpLine` |
| Menu / close | `RiMenuLine` / `RiCloseLine` |
| Check (trust points) | `RiCheckLine` |
| Phone | `RiPhoneLine` |
| Email | `RiMailLine` |
| WhatsApp | `RiWhatsappLine` |
| Address | `RiMapPinLine` |
| Hours | `RiTimeLine` |
| Download | `RiDownloadLine` |
| Media Relations pillar | `RiNewspaperLine` |
| Research & Reputation pillar | `RiSurveyLine` |
| Digital & Branding pillar | `RiComputerLine` |
| Production & Events pillar | `RiMovie2Line` |

Check each name against the installed version during setup. Remix Icon occasionally renames icons between releases.

## Photography

### Direction

Real work, real places. Pictures should look like MCL's daily work in Uganda:

- Press briefings, microphones on a podium, journalists at work.
- Studio and on-location video shoots, editing suites, cameras.
- School events, graduations and campus life, which matter for the education clients.
- Workshops and conferences with people actually engaged.
- Kampala in daylight, but street-level and specific, not a generic skyline.

Avoid handshakes, people in headsets, laptop-on-a-desk flat-lays, mostly non-African models, staged corporate smiles, and any AI-generated people.

### Sources and licensing

- Stock photos come from Pexels or Unsplash (free commercial licences), preferring African subjects and settings.
- Every photo is logged in `assets-src/photos/CREDITS.md` with its source URL and licence.
- Alt text describes what is pictured. A stock photo is never described as MCL staff, clients or work.
- Replace stock with real MCL photography as it becomes available (open question Q9).

### Treatment

| Use | Ratio | Radius |
|---|---|---|
| Home hero (full-bleed background) | Fills the section, about 2:1 on desktop; subject kept on the right | square |
| IntroSplit | 4:5 (portrait) | `rounded-lg` |
| Case study card | 3:2 | `rounded-lg` |
| Team | 1:1 | `rounded-lg` |
| Open Graph image | 1200×630 | n/a |

- No filters or duotones. Colour-correct for natural tone only.
- Text sits on a photo only in full-bleed heroes and page headers (D26). Those use one overlay made from the `surface-inverse` token (never a hex or black), the text is white (`surface-inverse-foreground`), and the photo has a calm, dark area for the text. Everywhere else, text and image sit side by side.
- Hero photos are decorative: `alt=""`, because the `h1` carries the meaning.
- Every photo is exported at 480, 768, 1080 and 1440 px, and a photo used as a full-bleed background also at 2400 px (`extraWidths` in `scripts/make-images.mjs`, mirrored by `wideVariants` in `app/content/images.ts`). Components pass a `sizes` hint that reflects how wide the picture really displays after cropping: a wide photo cropped to a narrow card shows much wider than the card.
- Every image has `alt` text that describes what's in it, not "image of".

## Logos

- **MCL logo:** `public/images/logo/logo.webp` (navy and orange) and `logo-inverse.webp` (navy parts white, orange kept) for dark bands. Rendered by `Logo`. Both, the favicons and the touch icon are built from `assets-src/logo/mcl-logo-source.png` by `npm run logo`. An SVG is still wanted (Q12).
- **Client and media-house logos:** only with permission (Q4). Until then, show names in text.
- Logos shown on the site appear in a single neutral colour, all at the same visual height.
