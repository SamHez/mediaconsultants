// Converts every photo in assets-src/photos to WebP in public/images, at
// several widths so phones download far fewer pixels than desktops:
//   <name>-480.webp, <name>-768.webp, <name>-1080.webp, <name>-1440.webp
// plus <name>-2400.webp for the photos used as full-bleed backgrounds.
// app/content/images.ts turns these into a srcset. Run: npm run images
// Commit the output so builds and CI never need sharp or the originals.
//
// Add a photo: drop a JPEG (about 1600px wide) in assets-src/photos, run this
// script, add a line to app/content/images.ts and a row to
// assets-src/photos/CREDITS.md.

import { mkdirSync, readdirSync, readFileSync, unlinkSync } from "node:fs"
import { basename, extname } from "node:path"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const widths = [480, 768, 1080, 1440]
const sourceDir = fileURLToPath(
  new URL("../assets-src/photos", import.meta.url)
)
const outDir = fileURLToPath(new URL("../public/images", import.meta.url))

// Full-bleed backgrounds need more pixels than a column image. Keep this in
// step with `wideVariants` in app/content/images.ts.
const extraWidths = { "press-conference": [2400] }

mkdirSync(outDir, { recursive: true })

const files = readdirSync(sourceDir).filter((f) =>
  [".jpg", ".jpeg", ".png"].includes(extname(f).toLowerCase())
)

for (const file of files) {
  const name = basename(file, extname(file))
  const source = readFileSync(`${sourceDir}/${file}`)
  const { width: sourceWidth = 0 } = await sharp(source).metadata()
  const wanted = [...widths, ...(extraWidths[name] ?? [])]
  for (const width of wanted) {
    // Never upscale a source smaller than the target width.
    if (width > sourceWidth && width !== widths.at(-1)) continue
    const info = await sharp(source)
      .rotate()
      .resize({ width: Math.min(width, sourceWidth) })
      .webp({ quality: 74, effort: 6 })
      .toFile(`${outDir}/${name}-${width}.webp`)
    console.log(
      `${name}-${width}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`
    )
  }
  // The single-width file from the earlier pipeline is replaced by the set.
  try {
    unlinkSync(`${outDir}/${name}.webp`)
  } catch {
    // already gone
  }
}

// Client and partner logos: assets-src/partners -> public/images/partners/<name>.webp,
// fitted inside a 192 x 192 box (three times the 64 px they are shown at) and never
// upscaled. Names are the file names; app/content/company.ts lists them.
const partnersIn = fileURLToPath(
  new URL("../assets-src/partners", import.meta.url)
)
const partnersOut = fileURLToPath(
  new URL("../public/images/partners", import.meta.url)
)
mkdirSync(partnersOut, { recursive: true })

for (const file of readdirSync(partnersIn)) {
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(extname(file).toLowerCase()))
    continue
  const name = basename(file, extname(file))
  const info = await sharp(readFileSync(`${partnersIn}/${file}`))
    .rotate()
    .resize({
      width: 192,
      height: 192,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 88, effort: 5 })
    .toFile(`${partnersOut}/${name}.webp`)
  console.log(
    `partners/${name}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`
  )
}
