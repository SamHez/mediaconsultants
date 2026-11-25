# Performance and accessibility

Many visitors will be on mobile data in Uganda, so the site must be fast on a mid-range Android phone over 4G, not only on office Wi-Fi.

## Performance budgets

Measure on the built site with Lighthouse, using mobile settings.

| Metric | Budget |
|---|---|
| Largest Contentful Paint | under 2.0 s |
| Cumulative Layout Shift | under 0.05 |
| Interaction to Next Paint | under 200 ms |
| JavaScript per page (gzip) | under 120 KB |
| Hero image | under 150 KB (AVIF) at mobile width |
| Lighthouse Performance, Accessibility, Best Practices, SEO | 95 or above each |

## How we meet them

- Prerendered HTML, so content appears before JavaScript loads.
- One variable font file, self-hosted with `font-display: swap`. Preload the Latin subset.
- Responsive images in AVIF and WebP with `srcset`, explicit dimensions and lazy loading below the fold.
- Third-party scripts only after launch, and only if needed. Never block rendering.
- Only the components a page uses are imported, so nothing unused is bundled.

## Accessibility: WCAG 2.2 AA

- **Contrast.** All token pairs in [../03_design-system/02_tokens.md](../03_design-system/02_tokens.md) were checked. Body text is at least 4.5:1, and input borders and focus rings are at least 3:1.
- **Keyboard.** Everything works with Tab, Enter, Space and Escape. A "Skip to content" link appears first on every page.
- **Focus.** A visible 2px ring with an offset, which is never removed.
- **Semantics.** Landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, and lists marked up as lists.
- **Forms.** Every input has a visible label. Errors are announced and linked to the field with `aria-describedby`.
- **Motion.** Every animation respects `prefers-reduced-motion`. Content is visible without animation.
- **Images.** Meaningful `alt` text. Decorative images use `alt=""`.
- **Touch targets.** At least 44×44 px on mobile.
