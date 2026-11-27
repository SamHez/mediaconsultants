import { Outlet } from "react-router"

import { SiteFooter } from "~/components/layout/site-footer"
import { SiteHeader } from "~/components/layout/site-header"
import { SkipLink } from "~/components/layout/skip-link"
import { useSolidHeader } from "~/lib/route-handle"
import { cn } from "~/lib/utils"

/**
 * Shared page frame: skip link, fixed header, content and footer. Most pages
 * open on a photo header that runs under the transparent bar; pages without
 * one set `handle.solidHeader` and get top padding to clear the bar.
 */
export default function SiteLayout() {
  const solidHeader = useSolidHeader()

  return (
    <>
      <SkipLink />
      <SiteHeader solid={solidHeader} />
      <main
        id="main"
        tabIndex={-1}
        className={cn("outline-none", solidHeader && "pt-16 lg:pt-18")}
      >
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
