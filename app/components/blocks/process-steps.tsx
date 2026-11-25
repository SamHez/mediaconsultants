import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import { process } from "~/content/company"

type ProcessStepsProps = { id: string }

/**
 * The four-step engagement process. Numbered because the order matters: each
 * step needs the one before it.
 */
export function ProcessSteps({ id }: ProcessStepsProps) {
  return (
    <Section tone="tint" aria-labelledby={id}>
      <div className="flex flex-col gap-16">
        <SectionHeading
          id={id}
          eyebrow="How we work"
          title="Four steps from first brief to measured result"
          align="split"
        />
        <ol className="grid gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-8">
          {process.map((step, index) => (
            <li key={step.title} className="flex flex-col gap-6">
              <span
                aria-hidden="true"
                className="text-h1 text-primary tabular-nums"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="relative flex flex-col gap-3 border-t border-primary/30 pt-6">
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 left-0 size-3 rounded-full bg-primary"
                />
                <h3 className="text-h3">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
