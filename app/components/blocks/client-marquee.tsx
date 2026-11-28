import { Container } from "~/components/layout/container"
import { cn } from "~/lib/utils"

type ClientMarqueeProps = {
  id: string
  title: string
  names: readonly string[]
}

function NameList({
  names,
  hidden,
}: {
  names: readonly string[]
  hidden?: boolean
}) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={cn(
        "flex shrink-0 items-center gap-12 pr-12",
        hidden && "motion-reduce:hidden"
      )}
    >
      {names.map((name) => (
        <li
          key={name}
          className="flex items-center gap-3 font-heading text-h3 whitespace-nowrap text-foreground/80"
        >
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-brand-accent"
          />
          {name}
        </li>
      ))}
    </ul>
  )
}

/**
 * "Trusted by" strip under the home hero: client names scrolling slowly, set
 * as text until logos are cleared (Q3, Q4). The list is rendered twice so the
 * loop is seamless; the copy is hidden from screen readers. Pauses on hover.
 * With reduced motion it stops and wraps instead.
 */
export function ClientMarquee({ id, title, names }: ClientMarqueeProps) {
  return (
    <section aria-labelledby={id} className="border-b bg-background">
      <Container className="flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:gap-12 lg:py-10">
        <h2
          id={id}
          className="max-w-xs shrink-0 text-sm font-medium text-muted-foreground lg:max-w-48"
        >
          {title}
        </h2>
        <div className="min-w-0 flex-1 overflow-hidden motion-safe:marquee-fade">
          <div className="flex w-max animate-marquee pause-on-hover motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap">
            <NameList names={names} />
            <NameList names={names} hidden />
          </div>
        </div>
      </Container>
    </section>
  )
}
