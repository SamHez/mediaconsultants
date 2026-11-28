import {
  Analytics01Icon,
  ComputerIcon,
  NewspaperIcon,
  Video01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { PillarIcon as PillarIconName } from "~/content/services"

const icons = {
  newspaper: NewspaperIcon,
  survey: Analytics01Icon,
  computer: ComputerIcon,
  movie: Video01Icon,
} as const

type PillarIconProps = {
  name: PillarIconName
  className?: string
}

/** The icon for one of the four practice areas. Decorative. */
export function PillarIcon({ name, className }: PillarIconProps) {
  return (
    <HugeiconsIcon
      icon={icons[name]}
      className={className}
      aria-hidden="true"
    />
  )
}
