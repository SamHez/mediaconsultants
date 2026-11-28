import { IconBox } from "~/components/shared/icon-box"
import { cn } from "~/lib/utils"

type ContactMethodProps = {
  icon: React.ReactNode
  label: string
  value: React.ReactNode
  /** Makes the whole row a link (tel:, mailto:, WhatsApp, Maps). */
  href?: string
  external?: boolean
}

const rowClass =
  "flex items-center gap-4 rounded-2xl bg-card p-4 shadow-card lg:p-5"

/**
 * One way to reach the company as a `rounded-2xl` row: a tinted icon box, a
 * small label and the value. With `href` the whole row is the link. Render
 * inside a <ul>.
 */
export function ContactMethod({
  icon,
  label,
  value,
  href,
  external,
}: ContactMethodProps) {
  const body = (
    <>
      <IconBox tinted>{icon}</IconBox>
      <span className="flex min-w-0 flex-col">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="font-medium break-words">{value}</span>
      </span>
    </>
  )

  return (
    <li>
      {href ? (
        <a
          href={href}
          className={cn(
            rowClass,
            "transition-shadow duration-150 hover:shadow-card-hover"
          )}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {body}
          {external ? (
            <span className="sr-only"> (opens in a new tab)</span>
          ) : null}
        </a>
      ) : (
        <div className={rowClass}>{body}</div>
      )}
    </li>
  )
}
