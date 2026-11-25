type ContactMethodProps = {
  icon: React.ReactNode
  label: string
  value: React.ReactNode
  /** Makes the value a link (tel:, mailto:, WhatsApp, Maps). */
  href?: string
  external?: boolean
}

/**
 * One way to reach the company: phone, WhatsApp, email, address or hours.
 * Render inside a <dl>. The icon sits inside the <dt> so the <dt> and <dd>
 * stay direct children of the wrapper, as a definition list requires.
 */
export function ContactMethod({
  icon,
  label,
  value,
  href,
  external,
}: ContactMethodProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="flex items-center gap-3 text-sm text-muted-foreground">
        <span className="text-primary [&_svg]:size-5" aria-hidden="true">
          {icon}
        </span>
        {label}
      </dt>
      <dd className="pl-8 font-medium break-words">
        {href ? (
          <a
            href={href}
            className="rounded-sm underline-offset-4 hover:text-primary hover:underline"
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {value}
          </a>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}
