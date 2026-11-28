import { Section } from "~/components/layout/section"
import { ResponsiveImage } from "~/components/shared/responsive-image"
import { process } from "~/content/company"
import { photos } from "~/content/images"

type ProcessStepsProps = {
  id: string
  title: string
  lead?: string
  photo?: { src: string; srcSet?: string; alt: string }
  tone?: "default" | "subtle"
}

const defaultPhoto = {
  ...photos.strategySession,
  alt: "Three colleagues leaning over a table of printed photographs and laptops, with a view of Kampala behind them",
}

/**
 * The four-step engagement process (layout after Flux, D35): heading and a
 * numbered list on one side, a tall photo on the other. Numbered because the
 * order matters.
 */
export function ProcessSteps({
  id,
  title,
  lead,
  photo = defaultPhoto,
  tone = "default",
}: ProcessStepsProps) {
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 id={id} className="max-w-heading text-h2">
              {title}
            </h2>
            {lead ? (
              <p className="max-w-md text-lead text-muted-foreground">{lead}</p>
            ) : null}
          </div>
          <ol className="flex flex-col gap-7">
            {process.map((step, index) => (
              <li key={step.title} className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-lg border bg-card font-heading font-medium tabular-nums"
                >
                  {index + 1}
                </span>
                <div className="flex flex-col gap-1 pt-1">
                  <h3 className="text-h4">
                    <span className="sr-only">Step {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ResponsiveImage
          src={photo.src}
          srcSet={photo.srcSet}
          alt={photo.alt}
          ratio="4/5"
          focus="left"
          className="rounded-2xl"
        />
      </div>
    </Section>
  )
}
