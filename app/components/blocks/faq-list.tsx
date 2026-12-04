import { Section } from "~/components/layout/section"
import { ArrowLink } from "~/components/shared/arrow-link"
import { Eyebrow } from "~/components/shared/eyebrow"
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

/** Uses the same questions and answers as the FAQPage structured data. */
export function FaqList({
  id,
  faqs,
  eyebrow,
  title = "Common questions",
  lead,
  link,
}: FaqListProps) {
  return (
    <Section aria-labelledby={id} spacing="compact">
      <div className="grid overflow-hidden rounded-xl border border-border bg-card md:grid-cols-[minmax(14rem,2fr)_3fr]">
        <div className="flex flex-col items-start justify-center gap-3 border-b bg-surface-accent p-6 md:border-r md:border-b-0 lg:p-9">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 id={id} className="text-h2">
            {title}
          </h2>
          {lead ? (
            <p className="max-w-xs text-muted-foreground">{lead}</p>
          ) : null}
          {link ? (
            <ArrowLink href={link.href} className="mt-1">
              {link.label}
            </ArrowLink>
          ) : null}
        </div>
        <Accordion keepMounted className="gap-2 p-3 sm:p-4 lg:p-5">
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.question}
              value={faq.question}
              className="rounded-lg border border-border bg-background transition-colors data-open:border-brand-accent/40 data-open:bg-surface-subtle"
            >
              <AccordionTrigger className="min-h-12 items-center gap-3 px-4 py-3 text-h4 hover:bg-surface-subtle hover:no-underline **:data-[slot=accordion-trigger-icon]:text-brand-accent-strong">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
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
