import {
  RiMapPinLine,
  RiPhoneLine,
  RiTimeLine,
  RiWhatsappLine,
} from "@remixicon/react"

import { site } from "~/content/site"

const linkClass =
  "inline-flex items-center gap-2 rounded-sm text-surface-inverse-foreground/85 hover:text-surface-inverse-foreground"

/** Thin bar above the header with the details visitors look for first. */
export function UtilityBar() {
  return (
    <div className="hidden bg-surface-inverse text-sm text-surface-inverse-foreground md:block">
      <div className="mx-auto flex h-10 w-full max-w-site items-center justify-between gap-6 px-(--gutter)">
        <p className="flex items-center gap-6 text-surface-inverse-foreground/85">
          <span className="hidden items-center gap-2 lg:inline-flex">
            <RiMapPinLine className="size-4" aria-hidden="true" />
            {site.address.full}
          </span>
          <span className="inline-flex items-center gap-2">
            <RiTimeLine className="size-4" aria-hidden="true" />
            Mon to Fri, 8:00 AM to 5:30 PM EAT
          </span>
        </p>
        <div className="flex items-center gap-6">
          <a href={`tel:${site.phone.tel}`} className={linkClass}>
            <RiPhoneLine className="size-4" aria-hidden="true" />
            {site.phone.display}
          </a>
          <a
            href={site.phone.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            <RiWhatsappLine className="size-4" aria-hidden="true" />
            WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  )
}
