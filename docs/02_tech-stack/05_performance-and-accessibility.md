# Performance and accessibility

Many visitors will be on mobile data in Uganda, so the site must be fast on a mid-range Android phone over 4G, not only on office Wi-Fi.

## Performance budgets

Measure on the built site with Lighthouse, using mobile settings.

| Metric | Budget |
|---|---|
| Largest Contentful Paint | under 2.0 s |
| Cumulative Layout Shift | under 0.05 |
| Interaction to Next Paint | under 200 ms |
| JavaScript per page (gzip) | under 170 KB (React and the router are 108 KB of it; see D55) |
| Hero image | under 150 KB (AVIF) at mobile width |
| Lighthouse Accessibility, Best Practices, SEO | 95 or above each (all are 100) |
| Lighthouse Performance | 95 or above on desktop (100), 90 or above on the simulated slow mobile profile (90 to 91) |

## How we meet them

- Prerendered HTML, so content appears before JavaScript loads.
- One variable font file, self-hosted with `font-display: swap`. Preload the Latin subset.
- Responsive images in AVIF and WebP with `srcset`, explicit dimensions and lazy loading below the fold.
- Third-party scripts only after launch, and only if needed. Never block rendering.
- Only the components a page uses are imported, so nothing unused is bundled.
- No menu or dialog library for the header. The Services dropdown is plain React and the mobile panel is the native `<dialog>` (D55). That removed about 80 KB of script from every page.
- Links prefetch their page on hover or touch (`prefetch="intent"`), so a click opens the next page at once. If a navigation is slow, a thin line along the top of the window shows that it registered (`NavigationProgress`).
- Photos at 480, 768, 1080 and 1440 px, so a phone picks the smallest file that is sharp. The header photo on inner pages sits under a heavy navy wash, so its `sizes` is `100vw`.
- The hero image has `fetchpriority="high"` and settles with a scale only, never a fade: an image that starts at zero opacity is not counted as painted, which delays the largest contentful paint.
- The footer logo and every picture below the first screen load lazily. The logo is 400 px wide (12 KB).
- Brotli (or gzip) for text, and a week of caching for photos. See [06_deployment.md](06_deployment.md).

## Measured (Lighthouse 13, the built site through `npm run preview`)

| Page | Mobile (simulated slow 4G) | Desktop |
|---|---|---|
| Home | 91 | 100 |
| About, Services, Our work, a service page | 90 to 91 | |

Largest contentful paint is about 0.3 s unthrottled and 0.8 s on the desktop profile. On the simulated mobile profile it is about 3.5 s, and that is set by the JavaScript, not the page: the same About page with its scripts removed scores 99 (LCP 1.7 s). React and the router are 108 KB gzipped and cannot be made smaller; the rest is the site's own code. Delaying hydration until after load would raise the simulated score, but a visitor who taps the menu in the first moments would get nothing, so we did not do it. Re-measure after any change that adds a dependency.

## Accessibility: WCAG 2.2 AA

- **Contrast.** All token pairs in [../03_design-system/02_tokens.md](../03_design-system/02_tokens.md) were checked. Body text is at least 4.5:1, and input borders and focus rings are at least 3:1.
- **Keyboard.** Everything works with Tab, Enter, Space and Escape. A "Skip to content" link appears first on every page.
- **Focus.** A visible 2px ring with an offset, which is never removed.
- **Semantics.** Landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, and lists marked up as lists.
- **Forms.** Every input has a visible label. Errors are announced and linked to the field with `aria-describedby`.
- **Motion.** Every animation respects `prefers-reduced-motion`. Content is visible without animation.
- **Images.** Meaningful `alt` text. Decorative images use `alt=""`.
- **Touch targets.** At least 44×44 px on mobile.
