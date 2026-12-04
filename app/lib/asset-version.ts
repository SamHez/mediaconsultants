/**
 * Appended to the logo and favicon URLs. Those files keep fixed names in
 * `public/` and the host caches images for a day, so change this when `npm run logo`
 * produces a new logo, or visitors keep seeing the old one.
 */
export const logoVersion = "6"

export const withLogoVersion = (path: string) => `${path}?v=${logoVersion}`
