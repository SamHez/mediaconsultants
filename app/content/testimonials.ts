/**
 * Client testimonials for the Home page (open question Q8, D40).
 *
 * Add only real quotes that the person quoted has approved in writing, with
 * their name, title and organisation exactly as they want them shown. Never
 * write, paraphrase or "tidy up" a quote. While this list is empty the
 * testimonials section does not render at all.
 */

export type Testimonial = {
  quote: string
  name: string
  /** Job title, e.g. "Head Teacher". */
  role: string
  organisation: string
}

export const testimonials: Testimonial[] = []

export const testimonialsCopy = {
  title: "What our clients say",
  lead: "In their own words, from organisations we have worked with.",
} as const
