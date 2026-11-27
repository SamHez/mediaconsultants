import { Breadcrumbs } from "~/components/layout/breadcrumbs"
import { Container } from "~/components/layout/container"
import { Section } from "~/components/layout/section"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { SectionHeading } from "~/components/shared/section-heading"
import type { Crumb } from "~/lib/schema"

type PageHeaderProps = {
  breadcrumbs: Crumb[]
  title: string
  lead?: React.ReactNode
  /**
   * A background photograph. The header then runs full width behind the
   * floating header, under a surface-inverse overlay with white text (D26).
   * Leave it out for plain pages such as the privacy policy.
   */
  photo?: { src: string; focus?: "center" | "top" | "left" | "right" }
  /** Buttons or links under the lead. */
  actions?: React.ReactNode
}

/** Top of every inner page. Renders the page's only h1. */
export function PageHeader({
  breadcrumbs,
  title,
  lead,
  photo,
  actions,
}: PageHeaderProps) {
  const content = (
    <div className="flex flex-col gap-8">
      <Breadcrumbs items={breadcrumbs} />
      <div className="flex flex-col gap-8">
        <SectionHeading as="h1" id="page-title" title={title} lead={lead} />
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </div>
    </div>
  )

  if (!photo) {
    return (
      <Section spacing="compact" aria-labelledby="page-title">
        {content}
      </Section>
    )
  }

  return (
    // Pulled up by the floating header's height (68px) so the photo runs to the
    // top of the window; pt-27 and lg:pt-32 add that 68px back inside.
    <section
      aria-labelledby="page-title"
      data-tone="inverse"
      className="group/section relative -mt-17 overflow-hidden bg-surface-inverse text-surface-inverse-foreground"
    >
      {/* Decorative background: the h1 carries the meaning, so no alt text. */}
      <div className="absolute inset-0">
        <ResponsiveImage
          src={photo.src}
          alt=""
          ratio="fill"
          square
          focus={photo.focus}
          priority
          className="bg-surface-inverse"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-surface-inverse/80 lg:bg-transparent lg:bg-linear-to-r lg:from-surface-inverse/90 lg:via-surface-inverse/75 lg:to-surface-inverse/50"
      />
      <Container className="relative pt-27 pb-12 sm:pb-14 lg:pt-32 lg:pb-16">
        {content}
      </Container>
    </section>
  )
}
