import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { cn } from "~/lib/utils"

type IntroSplitProps = {
  id: string
  title: string
  /** Paragraphs and any link. */
  children: React.ReactNode
  media: React.ReactNode
  /** Puts the media on the left on wide screens. */
  reverse?: boolean
  tone?: "default" | "subtle"
}

/** Text on one side, an image on the other. */
export function IntroSplit({
  id,
  title,
  children,
  media,
  reverse,
  tone,
}: IntroSplitProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-x-16">
        <div
          className={cn(
            "flex reveal flex-col gap-6 lg:col-span-6",
            reverse && "lg:order-2"
          )}
        >
          <SectionHeading id={id} title={title} />
          <div className="flex max-w-prose flex-col gap-4 text-muted-foreground">
            {children}
          </div>
        </div>
        <div
          className={cn(
            "reveal-2 lg:col-span-5",
            reverse ? "lg:order-1" : "lg:col-start-8"
          )}
        >
          {media}
        </div>
      </div>
    </Section>
  )
}
