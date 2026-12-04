/**
 * Photographs used on the site. Files are generated from assets-src/photos by
 * `npm run images` and live in public/images as WebP at 480, 768, 1080 and 1440 px wide
 * (plus 2400 px for full-bleed backgrounds), served to the browser as a srcset.
 * Sources are in assets-src/photos/CREDITS.md.
 *
 * Alt text describes what is pictured and never claims it is MCL's team
 * (open question Q9).
 */

const widths = [480, 768, 1080, 1440]
/** Photos that also have a larger file for full-bleed use. Keep in step with scripts/make-images.mjs. */
const wideVariants: Record<string, number[]> = { "press-conference": [2400] }

/** `src` is the 1440 px file; `srcSet` lets phones pick a smaller one. */
function photo(name: string) {
  const all = [...widths, ...(wideVariants[name] ?? [])]
  return {
    src: `/images/${name}-1440.webp`,
    srcSet: all.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", "),
  }
}

export const photos = {
  pressConference: photo("press-conference"),
  strategySession: photo("strategy-session"),
  kampalaStreet: photo("kampala-street"),
  conferenceStage: photo("conference-stage"),
  mediaMonitoring: photo("media-monitoring"),
  researchTeam: photo("research-team"),
  designer: photo("designer"),
  filmCrew: photo("film-crew"),
} as const

export type PhotoKey = keyof typeof photos

/** The photo and an honest description of it for each practice area. */
export const pillarPhotos: Record<
  | "media-relations"
  | "research-reputation"
  | "digital-branding"
  | "production-events",
  { photo: PhotoKey; alt: string }
> = {
  "media-relations": {
    photo: "mediaMonitoring",
    alt: "A person highlighting a newspaper beside a stack of papers, a cup of tea and a handwritten media monitoring sheet",
  },
  "research-reputation": {
    photo: "researchTeam",
    alt: "Three colleagues around a table with printed charts and a laptop, in an office overlooking a hillside neighbourhood",
  },
  "digital-branding": {
    photo: "designer",
    alt: "A woman using a drawing tablet at a desk, with a brand design on the monitor and colour swatches beside it",
  },
  "production-events": {
    photo: "filmCrew",
    alt: "A camera operator and a sound technician filming a seated man in a suit outdoors, in front of a school",
  },
}

type Focus = "center" | "top" | "left" | "right"

type HeaderPage =
  | "about"
  | "services"
  | "work"
  | "contact"
  | "insights"
  | keyof typeof pillarPhotos

/**
 * The photo behind each page header, with the part of the picture that stays
 * in view when it is cropped to a wide strip. The text sits on the left, so
 * the first choice is a photo whose subject is not hidden there.
 */
const headerPhotos: Record<HeaderPage, { photo: PhotoKey; focus?: Focus }> = {
  about: { photo: "strategySession" },
  services: { photo: "pressConference", focus: "right" },
  work: { photo: "filmCrew" },
  contact: { photo: "kampalaStreet" },
  insights: { photo: "mediaMonitoring" },
  "media-relations": { photo: "mediaMonitoring" },
  "research-reputation": { photo: "researchTeam" },
  "digital-branding": { photo: "designer" },
  "production-events": { photo: "filmCrew" },
}

/** Props for the `photo` of a PageHeader. */
export function headerPhoto(page: HeaderPage) {
  const { photo: key, focus } = headerPhotos[page]
  return { ...photos[key], focus }
}
