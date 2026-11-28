import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { Eyebrow } from "~/components/shared/eyebrow"
import { HandArrow } from "~/components/shared/hand-arrow"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion"

type FaqListProps = {
  id: string
  faqs: readonly { question: string; answer: string }[]
  eyebrow?: string
  title?: string
  lead?: string
  link?: { label: string; href: string }
}

/**
 * Questions and answers: heading, a line and a link on the left, the
 * accordion on the right. The same list feeds the FAQPage JSON-LD.
 */
export function FaqList({
  id,
  faqs,
  eyebrow,
  title = "Common questions",
  lead,
  link,
}: FaqListProps) {
  return (
    <Section aria-labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-16">
        <div className="flex reveal flex-col items-start gap-4 lg:col-span-5">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 id={id} className="max-w-heading text-h2">
            {title}
          </h2>
          {lead ? <p className="text-muted-foreground">{lead}</p> : null}
          {link ? <ArrowLink href={link.href}>{link.label}</ArrowLink> : null}
          <HandArrow className="mt-6 h-16 w-22 self-end text-brand-accent-strong lg:mr-10" />
        </div>
        <Accordion
          defaultValue={faqs[0] ? [faqs[0].question] : []}
          className="reveal-2 lg:col-span-7"
        >
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="py-5 text-base font-medium">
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
