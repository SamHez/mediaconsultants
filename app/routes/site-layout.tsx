import { Outlet } from "react-router"

import { SiteFooter } from "~/components/layout/site-footer"
import { SiteHeader } from "~/components/layout/site-header"
import { SkipLink } from "~/components/layout/skip-link"
import { UtilityBar } from "~/components/layout/utility-bar"

/** Shared page frame: skip link, utility bar, header, content and footer. */
export default function SiteLayout() {
  return (
    <>
      <SkipLink />
      <UtilityBar />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
