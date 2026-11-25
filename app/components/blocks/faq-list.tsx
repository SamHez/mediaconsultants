import { Section } from "~/components/layout/section"
import { SectionHeading } from "~/components/shared/section-heading"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion"

type FaqListProps = {
  id: string
  faqs: { question: string; answer: string }[]
}

/** Questions and answers. The same list feeds the FAQPage JSON-LD. */
export function FaqList({ id, faqs }: FaqListProps) {
  return (
    <Section aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id={id}
            eyebrow="Questions"
            title="Common questions"
          />
        </div>
        <Accordion className="lg:col-span-8">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="text-base font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent>
                <p className="max-w-prose text-muted-foreground">
                  {faq.answer}
                </p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}
