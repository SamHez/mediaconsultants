import { Link } from "react-router"

import { Button } from "~/components/ui/button"

type ButtonLinkProps = Omit<React.ComponentProps<typeof Button>, "render"> & {
  href: string
  /** Opens in a new tab. Use for outside sites and WhatsApp. */
  external?: boolean
  /** A file to save, such as a PDF. Always a plain anchor, never the router. */
  download?: boolean
}

/**
 * A link that looks like a Button. Internal paths use the router so pages
 * change without a reload. tel:, mailto:, outside links and downloads use a
 * plain anchor.
 */
export function ButtonLink({
  href,
  external,
  download,
  ...props
}: ButtonLinkProps) {
  const isInternal = href.startsWith("/") && !external && !download
  return (
    <Button
      nativeButton={false}
      render={
        isInternal ? (
          <Link prefetch="intent" to={href} />
        ) : (
          // Children are supplied by Button when it renders this element.
          // eslint-disable-next-line jsx-a11y/anchor-has-content
          <a
            href={href}
            download={download || undefined}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          />
        )
      }
      {...props}
    />
  )
}
