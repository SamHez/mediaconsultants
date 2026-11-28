import { Section } from "~/components/layout/section"
import type { Testimonial } from "~/content/testimonials"
import { revealStagger } from "~/lib/reveal"

type TestimonialGridProps = {
  id: string
  title: string
  lead?: string
  items: readonly Testimonial[]
  tone?: "default" | "subtle"
}

/**
 * Approved client quotes as `rounded-2xl` cards under a centred heading: the
 * quote, then a magenta rule, the person's name, title and organisation. Two
 * across, or three when there are three or more. A grid rather than a
 * carousel, so every quote is visible without interaction. Renders nothing
 * while there are no approved quotes (Q8): it is never filled with samples.
 */
export function TestimonialGrid({
  id,
  title,
  lead,
  items,
  tone = "default",
}: TestimonialGridProps) {
  if (items.length === 0) return null
  const columns = items.length >= 3 ? 3 : 2

  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="mx-auto flex max-w-2xl reveal flex-col items-center gap-4 text-center">
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {lead ? (
          <p className="text-lead text-muted-foreground">{lead}</p>
        ) : null}
      </div>
      <ul
        className={
          columns === 3
            ? "mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6"
            : "mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:gap-6"
        }
      >
        {items.map((item, index) => (
          <li key={item.name} className={revealStagger(index, columns)}>
            <figure className="flex h-full flex-col justify-between gap-8 rounded-2xl bg-card p-6 shadow-card lg:p-8">
              <blockquote className="text-lead">
                <p>&ldquo;{item.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="flex flex-col gap-1">
                <span
                  aria-hidden="true"
                  className="mb-3 h-0.5 w-10 rounded-full bg-brand-accent"
                />
                <span className="font-medium">{item.name}</span>
                <span className="text-sm text-muted-foreground">
                  {item.role}, {item.organisation}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  )
}
