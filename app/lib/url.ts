import { site } from "~/content/site"

/** Turns a site path such as "/about" into a full canonical URL. */
export function absoluteUrl(path: string): string {
  return path === "/" ? site.url : `${site.url}${path}`
}
