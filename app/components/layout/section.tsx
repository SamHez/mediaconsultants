import { cva, type VariantProps } from "class-variance-authority"

import { Container } from "~/components/layout/container"

const sectionVariants = cva("group/section", {
  variants: {
    tone: {
      default: "bg-background text-foreground",
      subtle: "bg-surface-subtle text-foreground",
      inverse: "bg-surface-inverse text-surface-inverse-foreground",
      // Raised navy. Only the v1 CtaBand uses it; it goes with CtaBand in phase 2.
      brand: "bg-surface-inverse-raised text-surface-inverse-foreground",
    },
    spacing: {
      default: "py-(--section-y)",
      compact: "py-(--section-y-compact)",
      none: "",
    },
  },
  defaultVariants: { tone: "default", spacing: "default" },
})

type SectionProps = Omit<React.ComponentProps<"section">, "className"> &
  VariantProps<typeof sectionVariants> & {
    containerSize?: "site" | "narrow"
    /** Layout-only classes for the inner container. */
    containerClassName?: string
  }

/**
 * Vertical rhythm, background tone and the content container for a page
 * section. Pages never pad or colour a section by hand.
 */
export function Section({
  tone,
  spacing,
  containerSize,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-tone={tone ?? "default"}
      className={sectionVariants({ tone, spacing })}
      {...props}
    >
      <Container size={containerSize} className={containerClassName}>
        {children}
      </Container>
    </section>
  )
}
