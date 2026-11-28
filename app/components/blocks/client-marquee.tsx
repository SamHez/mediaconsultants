import { Section } from "~/components/layout/section"
import { cn } from "~/lib/utils"

type Partner = { name: string; logo: string }

type ClientMarqueeProps = {
  id: string
  eyebrow: string
  title: string
  partners: readonly Partner[]
}

function LogoList({
  partners,
  hidden,
}: {
  partners: readonly Partner[]
  hidden?: boolean
}) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={cn(
        "flex shrink-0 items-center gap-6 pr-6",
        hidden && "motion-reduce:hidden"
      )}
    >
      {partners.map((partner) => (
        <li
          key={partner.name}
          className="grid h-28 w-44 shrink-0 place-items-center rounded-2xl bg-card p-5 shadow-card lg:h-32 lg:w-52"
        >
          <img
            src={partner.logo}
            alt={hidden ? "" : partner.name}
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full object-contain"
          />
        </li>
      ))}
    </ul>
  )
}

/**
 * "Our clients" strip under the home About section: a centred heading over a
 * row of logo cards that scrolls slowly. The list is rendered twice so the loop
 * is seamless; the copy is hidden from screen readers. Pauses on hover. With
 * reduced motion it stops and wraps instead.
 */
export function ClientMarquee({
  id,
  eyebrow,
  title,
  partners,
}: ClientMarqueeProps) {
  return (
    <Section tone="subtle" aria-labelledby={id}>
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-sm font-medium tracking-wide text-brand-accent-strong uppercase">
          {eyebrow}
        </p>
        <h2 id={id} className="max-w-heading text-h2">
          {title}
        </h2>
      </div>
      <div className="mt-12 overflow-hidden py-4 motion-safe:marquee-fade">
        <div className="flex w-max animate-marquee pause-on-hover motion-reduce:mx-auto motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          <LogoList partners={partners} />
          <LogoList partners={partners} hidden />
        </div>
      </div>
    </Section>
  )
}
