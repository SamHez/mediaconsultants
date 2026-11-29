import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * Class merging for the whole site. tailwind-merge has to be told about our
 * custom type scale (text-display, text-h1 and so on). Without that it reads
 * "text-h2" as a colour and drops it whenever it is combined with a real
 * colour such as "text-primary".
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["display", "h1", "h2", "title", "h3", "h4", "lead"] },
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
