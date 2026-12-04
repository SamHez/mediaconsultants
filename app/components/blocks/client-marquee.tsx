import { Section } from "~/components/layout/section"
import { cn } from "~/lib/utils"

type Partner = { name: string; logo: string }

type ClientMarqueeProps = {
  id: string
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
        hidden
          ? "motion-reduce:hidden"
          : "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
      )}
    >
      {partners.map((partner) => (
        <li
          key={partner.name}
          className="flex h-24 w-72 max-w-full shrink-0 items-center gap-4 rounded-lg bg-card p-4 lg:w-80"
        >
          {/* A fixed box, so every logo is fitted inside it and none overflows. */}
          <img
            src={partner.logo}
            alt=""
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
            className="size-16 shrink-0 object-contain"
          />
          <span className="line-clamp-3 text-sm leading-snug font-medium text-foreground">
            {partner.name}
          </span>
        </li>
      ))}
    </ul>
  )
}

/**
 * "Our clients" strip under the home About section, on the plain white ground
 * so it never matches the section on either side: a centred heading over a
 * row of logo cards that scrolls slowly. The list is rendered twice so the loop
 * is seamless; the copy is hidden from screen readers. Pauses on hover. With
 * reduced motion it stops and wraps instead.
 */
export function ClientMarquee({ id, title, partners }: ClientMarqueeProps) {
  return (
    <Section aria-labelledby={id} spacing="compact">
      <h2 id={id} className="reveal text-center text-h2">
        {title}
      </h2>
      <div className="mt-6 reveal-2 overflow-hidden py-2 motion-safe:marquee-fade">
        <div className="flex w-max animate-marquee pause-on-hover motion-reduce:mx-auto motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center">
          <LogoList partners={partners} />
          <LogoList partners={partners} hidden />
        </div>
      </div>
    </Section>
  )
}
