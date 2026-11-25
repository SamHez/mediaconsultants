type ContactMethodProps = {
  icon: React.ReactNode
  label: string
  value: React.ReactNode
  /** Makes the value a link (tel:, mailto:, WhatsApp, Maps). */
  href?: string
  external?: boolean
}

/** One way to reach the company: phone, WhatsApp, email, address or hours. */
export function ContactMethod({
  icon,
  label,
  value,
  href,
  external,
}: ContactMethodProps) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 text-primary [&_svg]:size-6" aria-hidden="true">
        {icon}
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="font-medium break-words">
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
    </div>
  )
}
