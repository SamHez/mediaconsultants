// Converts every photo in assets-src/photos to WebP at three widths in
// public/images. Run: pnpm images
// Commit the output so builds and CI never need sharp or the originals.
//
// Add a photo: drop a JPEG (about 1600px wide) in assets-src/photos, run this
// script, add a line to app/content/images.ts and a row to
// assets-src/photos/CREDITS.md.

import { mkdirSync, readdirSync } from "node:fs"
import { basename, extname } from "node:path"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const widths = [640, 960, 1440]
const sourceDir = fileURLToPath(
  new URL("../assets-src/photos", import.meta.url)
)
const outDir = fileURLToPath(new URL("../public/images", import.meta.url))

mkdirSync(outDir, { recursive: true })

const files = readdirSync(sourceDir).filter((f) =>
  [".jpg", ".jpeg", ".png"].includes(extname(f).toLowerCase())
)

for (const file of files) {
  const name = basename(file, extname(file))
  const input = sharp(`${sourceDir}/${file}`).rotate()
  const { width: sourceWidth = 0 } = await input.metadata()
  for (const width of widths) {
    // Never upscale a source smaller than the target width.
    const target = Math.min(width, sourceWidth)
    const info = await input
      .clone()
      .resize({ width: target })
      .webp({ quality: 76, effort: 5 })
      .toFile(`${outDir}/${name}-${width}.webp`)
    console.log(
      `${name}-${width}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`
    )
  }
}
