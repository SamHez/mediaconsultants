import { Breadcrumbs } from "~/components/layout/breadcrumbs"
import { Container } from "~/components/layout/container"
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
   * Leave it out for plain pages such as the privacy policy: the header is
   * then a light band that also starts behind the floating header.
   */
  photo?: {
    src: string
    srcSet?: string
    focus?: "center" | "top" | "left" | "right"
  }
  /** Buttons or links under the lead. */
  actions?: React.ReactNode
  /** Narrow container, to line up with a prose page below. Plain headers only. */
  narrow?: boolean
}

/** Top of every inner page. Renders the page's only h1. */
export function PageHeader({
  breadcrumbs,
  title,
  lead,
  photo,
  actions,
  narrow = false,
}: PageHeaderProps) {
  const content = (
    <div className="flex flex-col gap-8">
      <div className="animate-rise">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <div className="flex animate-rise flex-col gap-8 anim-delay-100">
        <SectionHeading as="h1" id="page-title" title={title} lead={lead} />
        {actions ? (
          <div className="flex flex-wrap items-center gap-3">{actions}</div>
        ) : null}
      </div>
    </div>
  )

  if (!photo) {
    return (
      <section
        aria-labelledby="page-title"
        className="border-b bg-surface-subtle"
      >
        <Container
          size={narrow ? "narrow" : "site"}
          className="pt-28 pb-10 lg:pt-36 lg:pb-14"
        >
          {content}
        </Container>
      </section>
    )
  }

  return (
    // Starts at the top of the window, under the transparent fixed header
    // (64px, 72px on lg). The top padding clears it; content sits at the bottom.
    <section
      aria-labelledby="page-title"
      data-tone="inverse"
      className="group/section relative flex min-h-96 items-end overflow-hidden bg-surface-inverse text-surface-inverse-foreground lg:min-h-112"
    >
      {/* Decorative background: the h1 carries the meaning, so no alt text. */}
      <div className="absolute inset-0">
        <ResponsiveImage
          src={photo.src}
          srcSet={photo.srcSet}
          // A wide photo cropped to a short band is scaled up to fill it, so on
          // phones the image is shown much wider than the screen.
          sizes="(min-width: 768px) 100vw, 180vw"
          alt=""
          ratio="fill"
          square
          focus={photo.focus}
          priority
          className="bg-surface-inverse"
        />
      </div>
      {/* An even navy wash, slightly heavier on the left where the text sits. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-surface-inverse/75 lg:bg-transparent lg:bg-linear-to-r lg:from-surface-inverse/85 lg:to-surface-inverse/65"
      />
      <Container className="relative pt-28 pb-12 sm:pb-14 lg:pt-36 lg:pb-16">
        {content}
      </Container>
    </section>
  )
}
