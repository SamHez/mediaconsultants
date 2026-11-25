import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { Eyebrow } from "~/components/shared/eyebrow"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { photos } from "~/content/images"

/**
 * Who MCL is, said as one large statement. The first sentence is the claim,
 * the second (set in grey) is the proof. A wide photograph runs the full
 * container width beneath it.
 */
export function IntroStatement() {
  return (
    <Section aria-labelledby="about-title">
      <div className="flex flex-col gap-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-3">
            <Eyebrow>Who we are</Eyebrow>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-9">
            <h2 id="about-title" className="max-w-4xl text-h2 text-foreground">
              We are journalists and technologists working as an extension of
              your communications team.{" "}
              <span className="text-muted-foreground">
                Every campaign starts with a situation assessment, audience
                analysis and clear business objectives, so the work answers a
                real question.
              </span>
            </h2>
            <ArrowLink href="/about">About MCL</ArrowLink>
          </div>
        </div>
        <ResponsiveImage
          {...photos.teamMeeting}
          alt="Four women at a meeting table in a bright office, listening to a colleague speak"
          ratio="21/9"
          square
          sizes="(min-width: 1280px) 1216px, 100vw"
        />
      </div>
    </Section>
  )
}
