import { Section } from "~/components/layout/section"
import { AccentRule } from "~/components/shared/accent-rule"
import { Eyebrow } from "~/components/shared/eyebrow"
import { SectionHeading } from "~/components/shared/section-heading"
import { cn } from "~/lib/utils"

type IntroSplitProps = {
  id: string
  eyebrow?: string
  title: string
  /** Paragraphs and any link. */
  children: React.ReactNode
  media: React.ReactNode
  /** Puts the media on the left on wide screens. */
  reverse?: boolean
  tone?: "default" | "subtle"
}

/**
 * Text on one side, an image on the other, in equal halves. An optional
 * eyebrow sits above the heading, and a short orange line closes the text.
 */
export function IntroSplit({
  id,
  eyebrow,
  title,
  children,
  media,
  reverse,
  tone,
}: IntroSplitProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-x-24">
        <div
          className={cn(
            "flex reveal flex-col gap-6 lg:col-span-6",
            reverse && "lg:order-2"
          )}
        >
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <SectionHeading id={id} title={title} />
          <div className="flex max-w-prose flex-col gap-4 text-muted-foreground">
            {children}
          </div>
          <AccentRule className="mt-2" />
        </div>
        <div className={cn("reveal-2 lg:col-span-6", reverse && "lg:order-1")}>
          {media}
        </div>
      </div>
    </Section>
  )
}
