/**
 * Photographs used on the site. Files are generated from assets-src/photos by
 * `pnpm images` and live in public/images, one WebP (1440 px wide) each.
 * Sources are in assets-src/photos/CREDITS.md.
 *
 * Alt text describes what is pictured and never claims it is MCL's team
 * (open question Q9).
 */

function photo(name: string) {
  return { src: `/images/${name}.webp` }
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
  "about" | "services" | "work" | "contact" | keyof typeof pillarPhotos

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
