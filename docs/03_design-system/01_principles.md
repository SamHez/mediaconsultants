# Design principles

## The idea

**Press-office precision on a clean white page.** MCL comes from journalism and runs on ICT. The site should feel like a well-edited news page meeting a well-built product site. It's calm, exact and confident, with one blue doing all the talking.

## What we take from the references

We borrow principles from these sites, never layouts, copy or assets.

| From | We take | We leave |
|---|---|---|
| **read.ai** | A white canvas with one strong blue. Generous space. A clear step-by-step "how it works". Short, plain section headings. | Product-app UI, purple-indigo gradients, cartoon illustration, chat widgets. |
| **eabbafrica.com** | A corporate, editorial voice. Fluid type that scales with the screen. Tight letter-spacing on big headings. Photo-led sections. A directory-style list for sectors (we use it for the four service pillars). Small radii. | The green and gold palette. Heavy entrance animations. |

## Visual rules

1. **One accent.** Blue (`primary`) marks actions and key emphasis only. Everything else is black, greys and white.
2. **Type carries the hierarchy.** Size, weight and space do the work before colour, borders or boxes.
3. **Borders over shadows.** Use hairline borders to separate. Shadows are reserved for floating layers (menus, sheets).
4. **Cards only when items are separate objects** (case studies, team members). Lists of services are rows, not a grid of identical boxes.
5. **Small, consistent radii.** 6px on controls, 8px on cards and images. Nothing pill-shaped except badges.
6. **A real grid.** Everything aligns to the container and a 12-column grid. Left-aligned text, never centred paragraphs.
7. **Numbers only when they mean order.** The 4-step process is numbered because it's a sequence. Service pillars aren't numbered.
8. **Little motion.** Hover and focus states, the services photo swap, and nothing else. The hero does not animate in, because the headline is the largest paint and must appear immediately. Content is fully visible without animation.

## The MCL signature

One detail no other company's site would have: **dateline eyebrows**. A label set like a press-release dateline, in small caps: `KAMPALA — MEDIA · PR · DIGITAL`. It is a nod to the newsroom.

It is **reserved for the home hero and the top of each inner page** (`<Eyebrow dateline>`). Every other section uses a plain eyebrow or none. Repeated on every section it turns into wallpaper, which is what the first build did.

The PC-and-mouse concept belongs to the logo (Phase 2). The interface doesn't repeat it with cursor gimmicks.

## Layout moves we use

Boldness goes in a few places and everything around it stays quiet.

1. **Big type.** The home hero headline is set at display size with the second sentence in blue. It is the only place the display size is used, apart from the closing call to action.
2. **Edge-to-edge photography with square corners.** The hero photo runs to the right edge of the window, and the Who we are photo spans the container. Small rounded photo boxes are not used for hero or feature images.
3. **A change of ground.** White, then a pale blue band for the process, a deep navy band for clients, and the brand blue for the closing call to action. Adjacent sections never look alike.
4. **Type before boxes.** Services and clients are rows of large type separated by hairlines, not cards.
5. **One interaction.** On wide screens the services directory swaps a large photo as you point at a row. Every row is still a plain link, and nothing is hidden on touch screens.
6. **Facts as a ledger.** Team size, practice areas, sectors and registration number sit in a row of large numerals under the hero. Every figure must be true and checkable.

A numbered marker is allowed only where order matters, which on the home page means the four-step process.

## Banned ("AI slop" checklist)

Reject any design or code review that includes:

- Gradient hero backgrounds, mesh blobs, glassmorphism, glowing orbs.
- Emoji as icons or bullets.
- Purple-to-blue gradients, or any gradient text.
- Every card with the same rounded corners, shadow and an icon in a tinted circle.
- Centred, three-column "feature" grids repeated down the page.
- Stock photos of handshakes, people in headsets, or generic skylines. AI-generated people.
- Invented statistics ("500+ happy clients", "98% satisfaction").
- Buzzwords: elevate, unlock, seamless, cutting-edge, leverage, synergy, world-class, empower, game-changer.
- `01 / 02 / 03` labels on things that aren't a sequence.
- Fake testimonials or placeholder logos left in production.

## Writing

- **Plain and specific.** "We place adverts in New Vision, Daily Monitor and The Observer" beats "We amplify your brand across leading platforms".
- **Sentence case** for headings and buttons: "Request a consultation", not "Request A Consultation".
- **British spelling,** to match the client's documents: organisation, programme, colour.
- **Buttons say what happens:** "Send enquiry", "Download capability statement", "Chat on WhatsApp".
- **Short paragraphs,** around 65 characters per line at most.
- **Profile copy is a source, not final text.** Rewrite it for the web, keep the facts, and drop the superlatives.
