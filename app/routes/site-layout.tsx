import { Outlet } from "react-router"

import { NavigationProgress } from "~/components/layout/navigation-progress"
import { ScrollReveal } from "~/components/layout/scroll-reveal"
import { ScrollToTop } from "~/components/layout/scroll-to-top"
import { SiteFooter } from "~/components/layout/site-footer"
import { SiteHeader } from "~/components/layout/site-header"
import { SkipLink } from "~/components/layout/skip-link"

/**
 * Shared page frame: loading line, skip link, floating island header, content, footer and
 * the floating back-to-top button.
 * Every page opens with something that runs under the island: a photo header,
 * the plain header band, or a section with `spacing="top"`.
 */
export default function SiteLayout() {
  return (
    <>
      <NavigationProgress />
      <SkipLink />
      <ScrollReveal />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollToTop />
    </>
  )
}
