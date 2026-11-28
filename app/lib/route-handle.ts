import { useMatches } from "react-router"

/**
 * Per-route layout options, exported from a route module as `handle`.
 * Most pages open on a photo header that runs under the floating island
 * header. Pages that open without one (privacy, 404) set `clearHeader`, and
 * the layout pads the top so their content starts below the island.
 */
export type RouteHandle = {
  clearHeader?: boolean
}

/** True when the current route asks for top padding to clear the header. */
export function useClearHeader(): boolean {
  return useMatches().some(
    (match) => (match.handle as RouteHandle | undefined)?.clearHeader === true
  )
}
