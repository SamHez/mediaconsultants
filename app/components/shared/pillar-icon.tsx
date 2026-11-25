import {
  RiComputerLine,
  RiMovie2Line,
  RiNewspaperLine,
  RiSurveyLine,
} from "@remixicon/react"

import type { PillarIcon as PillarIconName } from "~/content/services"

const icons = {
  newspaper: RiNewspaperLine,
  survey: RiSurveyLine,
  computer: RiComputerLine,
  movie: RiMovie2Line,
} as const

type PillarIconProps = {
  name: PillarIconName
  className?: string
}

/** The icon for one of the four practice areas. Decorative. */
export function PillarIcon({ name, className }: PillarIconProps) {
  const Icon = icons[name]
  return <Icon className={className} aria-hidden="true" />
}
