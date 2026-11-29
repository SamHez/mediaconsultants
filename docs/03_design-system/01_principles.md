# Design principles (v2)

v2 replaced the first direction on 2026-11-27 (D27). The full plan, with the critique of v1 and the phases, is in [../05_redesign/00_plan.md](../05_redesign/00_plan.md).

## The idea

**A confident corporate consultancy in the logo's navy.** MCL comes from journalism and runs on ICT. The site should feel established and organised: strong photography at the top of every page, clear sections that each do one job, and the brand's navy doing the talking. Calm, not loud. Structured, not sparse.

## References

We borrow structure and principles, never layouts, copy or assets.

| From | We take | We leave |
|---|---|---|
| **Flux** (UiCore template), the main layout reference since D35 | The home structure: a dark hero band with three cards across its edge, a centred heading over a card grid, numbered steps beside a photo, a dark proof section, an FAQ split, a call-to-action panel, a light footer. (Its large card radii were dropped in D45.) | Its colours and fonts, the charts and dashboards, testimonials and big numbers we can't back up, the email capture. |
| **Konkrid** (UiCore template), header only | A full-bleed photo hero with a clean header over it. Image-led sections alternating with plain ones. Inner pages that open on a photo header. A strong closing contact block. | Its stats counters, video lightboxes, news and history sections, and anything we have no true content for. |
| **eabbafrica.com** | A corporate voice, fluid type, tight tracking on large headings, small radii. | Its palette and entrance animations. |

## Visual rules

1. **Navy does the work.** Logo navy (`primary`, `surface-inverse`) is the action colour on light grounds and the dark ground for the hero overlay, dark bands and the footer.
2. **Magenta is a signature.** `brand-accent` appears in small doses: the active nav underline, a short rule, icons on navy. Never a large fill, a button or body text.
3. **Small text, clear headings.** Body text is 15px and nav 14px. Hierarchy comes from the gap between body and heading sizes, not from colour.
4. **Neighbouring sections never share a pattern.** Alternate split layouts, card grids, a dark band and numbered steps. Grounds alternate between white, `surface-subtle` (the pale navy tint) and navy.
5. **Cards with icons where items are parallel and scannable**: services, sectors, values, the services inside a pillar. Cards are flat, with no shadow: white on a tinted section, tinted on a white one (D51), at `rounded-lg` (6px); panels are `rounded-xl` (8px) (D45). The icon sits in a small bordered square or stands alone; it is never in a tinted circle.
6. **Icons from Remix (line), with meaning.** Each icon names its item (a newspaper for media relations, a survey sheet for research). No decorative icons.
7. **Numbers only for sequences.** The four-step process is numbered. Nothing else is.
8. **Little motion.** Hover and focus states, and the slow client marquee under the home hero (it pauses on hover and stops under reduced motion). No entrance animations, parallax or counters.
9. **A real grid.** Everything aligns to the container and a 12-column grid. Body text is left-aligned; a section heading and its one-line lead may be centred above a card grid (D35).
10. **Less copy.** Each section says one thing in a heading and at most two sentences. Detail lives on the inner pages.

## Photography

- **Full-bleed photo with a navy overlay** for the home hero and every inner page header (D26). The overlay is an even wash or a gentle left-weighted wash, never a coloured gradient.
- Elsewhere, photos sit in cards or split layouts at a 6px radius.

## Banned ("AI slop" checklist)

Reject any design or code review that includes:

- Gradient hero backgrounds, mesh blobs, glassmorphism, glowing orbs.
- Emoji as icons or bullets.
- Purple-to-blue gradients, or any gradient text.
- Icons in tinted circles on every card; identical cards with shadows repeated down the page.
- Centred, three-column "feature" grids repeated down the page.
- Stock photos of handshakes, people in headsets, or generic skylines. AI-generated people.
- Invented statistics ("500+ happy clients", "98% satisfaction"), and stats rows filled with numbers that don't matter to a visitor.
- Buzzwords: elevate, unlock, seamless, cutting-edge, leverage, synergy, world-class, empower, game-changer.
- `01 / 02 / 03` labels on things that aren't a sequence.
- Eyebrow labels above headings (D24).
- Fake testimonials or placeholder logos left in production.

## Writing

- **Plain and specific.** "We place adverts in New Vision, Daily Monitor and The Observer" beats "We amplify your brand across leading platforms".
- **Sentence case** for headings and buttons: "Request a consultation", not "Request A Consultation". One exception, by client request: the sector titles on the Our work cards are set in capitals ("REAL ESTATE AND PROPERTY"). The content keeps them in title case; the capitals come from CSS.
- **British spelling,** to match the client's documents: organisation, programme, colour.
- **Buttons say what happens:** "Send enquiry", "Download capability statement", "Chat on WhatsApp".
- **Short paragraphs,** around 65 characters per line at most.
- **Profile copy is a source, not final text.** Rewrite it for the web, keep the facts, and drop the superlatives.
