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
