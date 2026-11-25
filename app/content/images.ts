/**
 * Photographs used on the site. Files are generated from assets-src/photos by
 * `pnpm images` and live in public/images. Sources and licences are in
 * assets-src/photos/CREDITS.md.
 *
 * These are stock photographs until MCL supplies its own (open question Q9),
 * so alt text describes what is pictured and never claims it is MCL's team.
 */

const widths = [640, 960, 1440] as const

function photo(name: string) {
  return {
    src: `/images/${name}-960.webp`,
    srcSet: widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", "),
  }
}

export const photos = {
  pressBriefing: photo("press-briefing"),
  teamMeeting: photo("team-meeting"),
  teamSession: photo("team-session"),
  newspapers: photo("newspapers"),
  researchCharts: photo("research-charts"),
  designLaptop: photo("design-laptop"),
  cameraCrew: photo("camera-crew"),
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
    photo: "newspapers",
    alt: "A stack of folded newspapers on a table",
  },
  "research-reputation": {
    photo: "researchCharts",
    alt: "Colleagues around a table pointing at printed charts and graphs",
  },
  "digital-branding": {
    photo: "designLaptop",
    alt: "A woman working on a laptop that shows a design moodboard",
  },
  "production-events": {
    photo: "cameraCrew",
    alt: "A camera operator and a sound technician filming an outdoor interview with a microphone",
  },
}
