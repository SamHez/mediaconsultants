import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { process } from "~/content/company"

type ProcessStepsProps = { id: string }

/** The four-step engagement process. Numbered because the order matters. */
export function ProcessSteps({ id }: ProcessStepsProps) {
  return (
    <Section tone="tint" aria-labelledby={id}>
      <div className="flex flex-col gap-12">
        <SectionHeading
          id={id}
          eyebrow="How we work"
          title="Four steps from first brief to measured result"
          align="split"
        />
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {process.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 border-t-2 border-primary pt-5"
            >
              <span className="text-label font-medium text-primary uppercase tabular-nums">
                Step {index + 1}
              </span>
              <h3 className="text-h3">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
