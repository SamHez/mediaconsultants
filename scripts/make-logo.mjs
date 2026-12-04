// Builds the transparent web logo and browser icons from the supplied artwork.
// Run npm run logo after replacing the source, update Logo's intrinsic size,
// and bump logoVersion in app/lib/asset-version.ts.

import { writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const source = root("assets-src/logo/mcl-logo-source.png")
const LOGO_WIDTH = 400

const { data, info } = await sharp(source)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })
const { width, height } = info

// Find the dark outer outline in each row. Mask only the area outside it so
// the white lettering, inner trim, and laptop artwork stay opaque.
for (let y = 0; y < height; y++) {
  let left = width
  let right = -1
  for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 4
    if (data[i] < 180 && data[i + 1] < 160 && data[i + 2] < 155) {
      left = Math.min(left, x)
      right = x
    }
  }

  for (let x = 0; x < width; x++) {
    if (x >= left && x <= right) continue
    const i = (y * width + x) * 4
    const alongOutline = x === left - 1 || x === right + 1
    const lightest = Math.max(data[i], data[i + 1], data[i + 2])
    data[i + 3] = alongOutline
      ? Math.max(0, Math.min(255, (247 - lightest) * 3))
      : 0
  }
}

const artwork = await sharp(data, { raw: { width, height, channels: 4 } })
  .trim({ threshold: 1 })
  .png()
  .toBuffer()

const logo = await sharp(artwork)
  .resize({ width: LOGO_WIDTH })
  .webp({ quality: 90, effort: 6 })
  .toBuffer({ resolveWithObject: true })
writeFileSync(root("public/images/logo/logo.webp"), logo.data)

async function square(size, inset = 0) {
  const inner = size - inset * 2
  const background = { r: 0, g: 0, b: 0, alpha: 0 }
  return sharp(artwork)
    .resize(inner, inner, { fit: "contain", background })
    .extend({
      extendWith: "background",
      top: inset,
      right: inset,
      bottom: inset,
      left: inset,
      background,
    })
    .png()
    .toBuffer()
}
writeFileSync(root("public/favicon-32.png"), await square(32))
writeFileSync(root("public/favicon-192.png"), await square(192))
writeFileSync(root("public/apple-touch-icon.png"), await square(180, 25))

// favicon.ico: PNG images inside an ICO container (16, 32 and 48 px).
const sizes = [16, 32, 48]
const pngs = await Promise.all(sizes.map((size) => square(size)))
const header = Buffer.alloc(6 + 16 * sizes.length)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
sizes.forEach((s, i) => {
  const at = 6 + i * 16
  header.writeUInt8(s, at)
  header.writeUInt8(s, at + 1)
  header.writeUInt8(0, at + 2)
  header.writeUInt8(0, at + 3)
  header.writeUInt16LE(1, at + 4)
  header.writeUInt16LE(32, at + 6)
  header.writeUInt32LE(pngs[i].length, at + 8)
  header.writeUInt32LE(offset, at + 12)
  offset += pngs[i].length
})
writeFileSync(root("public/favicon.ico"), Buffer.concat([header, ...pngs]))

console.log(`Set Logo width/height to ${logo.info.width}x${logo.info.height}`)
