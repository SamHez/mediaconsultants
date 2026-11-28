/**
 * The scroll-reveal class for item `index` in a grid with `columns` columns, so
 * the items in one row arrive one after another. The class names are written
 * out in full so Tailwind finds them.
 */
const stagger = ["reveal", "reveal-2", "reveal-3"] as const

export function revealStagger(index: number, columns = 3) {
  return stagger[index % Math.min(columns, stagger.length)]
}
