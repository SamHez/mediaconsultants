import {
  RiAwardLine,
  RiBriefcase4Line,
  RiBuilding2Line,
  RiCompass3Line,
  RiEyeLine,
  RiFlagLine,
  RiGovernmentLine,
  RiGraduationCapLine,
  RiHandHeartLine,
  RiLightbulbLine,
  RiMapPin2Line,
  RiSearchEyeLine,
  RiShieldCheckLine,
  RiShoppingBag3Line,
  RiStackLine,
  RiTeamLine,
} from "@remixicon/react"

import type { IconName } from "~/content/icons"

const icons = {
  stack: RiStackLine,
  "search-eye": RiSearchEyeLine,
  briefcase: RiBriefcase4Line,
  team: RiTeamLine,
  "map-pin": RiMapPin2Line,
  "shield-check": RiShieldCheckLine,
  government: RiGovernmentLine,
  "shopping-bag": RiShoppingBag3Line,
  building: RiBuilding2Line,
  graduation: RiGraduationCapLine,
  "hand-heart": RiHandHeartLine,
  lightbulb: RiLightbulbLine,
  award: RiAwardLine,
  compass: RiCompass3Line,
  eye: RiEyeLine,
  flag: RiFlagLine,
} as const

type ContentIconProps = {
  name: IconName
  className?: string
}

/** A Remix line icon named in content. Decorative: the text beside it carries the meaning. */
export function ContentIcon({ name, className }: ContentIconProps) {
  const Icon = icons[name]
  return <Icon className={className} aria-hidden="true" />
}
