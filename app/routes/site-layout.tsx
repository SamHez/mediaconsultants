import { Outlet } from "react-router"

import { SiteFooter } from "~/components/layout/site-footer"
import { SiteHeader } from "~/components/layout/site-header"
import { SkipLink } from "~/components/layout/skip-link"
import { useClearHeader } from "~/lib/route-handle"
import { cn } from "~/lib/utils"

/**
 * Shared page frame: skip link, floating island header, content and footer.
 * Most pages open on a photo header that runs under the island; pages without
 * one set `handle.clearHeader` and get top padding to clear it.
 */
export default function SiteLayout() {
  const clearHeader = useClearHeader()

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main
        id="main"
        tabIndex={-1}
        className={cn("outline-none", clearHeader && "pt-20 lg:pt-22")}
      >
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
