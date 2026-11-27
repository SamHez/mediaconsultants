import { useMatches } from "react-router"

/**
 * Per-route layout options, exported from a route module as `handle`.
 * By default the header sits transparent over the page's photo header.
 * Pages that open without a photo (privacy, 404) set `solidHeader`.
 */
export type RouteHandle = {
  solidHeader?: boolean
}

/** True when the current route asks for a solid header from the top. */
export function useSolidHeader(): boolean {
  return useMatches().some(
    (match) => (match.handle as RouteHandle | undefined)?.solidHeader === true
  )
}
