import {
  Award01Icon,
  BankIcon,
  Briefcase01Icon,
  Building03Icon,
  Compass01Icon,
  Flag01Icon,
  HandHeartIcon,
  Idea01Icon,
  Layers01Icon,
  Location01Icon,
  Mortarboard02Icon,
  SearchVisualIcon,
  SecurityCheckIcon,
  ShoppingBag01Icon,
  UserGroupIcon,
  ViewIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { IconName } from "~/content/icons"

const icons = {
  stack: Layers01Icon,
  "search-eye": SearchVisualIcon,
  briefcase: Briefcase01Icon,
  team: UserGroupIcon,
  "map-pin": Location01Icon,
  "shield-check": SecurityCheckIcon,
  government: BankIcon,
  "shopping-bag": ShoppingBag01Icon,
  building: Building03Icon,
  graduation: Mortarboard02Icon,
  "hand-heart": HandHeartIcon,
  lightbulb: Idea01Icon,
  award: Award01Icon,
  compass: Compass01Icon,
  eye: ViewIcon,
  flag: Flag01Icon,
} as const

type ContentIconProps = {
  name: IconName
  className?: string
}

/** A Hugeicons stroke icon named in content. Decorative: the text beside it carries the meaning. */
export function ContentIcon({ name, className }: ContentIconProps) {
  return (
    <HugeiconsIcon
      icon={icons[name]}
      className={className}
      aria-hidden="true"
    />
  )
}
