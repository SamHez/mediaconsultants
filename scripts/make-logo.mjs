// Builds every logo file from assets-src/logo/mcl-logo-source.png (navy and
// orange, transparent background):
//   public/images/logo/logo.webp          the full logo, for light grounds
//   public/images/logo/logo-inverse.webp  navy parts turned white, orange kept,
//                                         for navy grounds (footer, PDF, OG)
//   public/favicon.ico, favicon-32.png, favicon-192.png, apple-touch-icon.png
//                                         made from the mark (mouse and laptop)
// Run: npm run logo. Commit the output. To change the logo, replace the source PNG
// and run it again, then update the `width` and `height` in
// app/components/shared/logo.tsx if the proportions changed, and bump
// logoVersion in app/lib/asset-version.ts so browsers drop the cached logo.

import { writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

import sharp from "sharp"

const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const source = root("assets-src/logo/mcl-logo-source.png")
const ALPHA = 24

const { data, info } = await sharp(source)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info

// Tight bounds of the artwork, and the columns it occupies.
let minX = W,
  maxX = 0,
  minY = H,
  maxY = 0
const column = new Array(W).fill(false)
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (data[(y * W + x) * 4 + 3] > ALPHA) {
      column[x] = true
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }
}
const full = {
  left: minX,
  top: minY,
  width: maxX - minX + 1,
  height: maxY - minY + 1,
}

// The mark is the first run of occupied columns (the orange divider and the
// wordmark come after a gap).
let markEnd = minX
while (markEnd < W && column[markEnd]) markEnd++
let markTop = H,
  markBottom = 0
for (let y = 0; y < H; y++) {
  for (let x = minX; x < markEnd; x++) {
    if (data[(y * W + x) * 4 + 3] > ALPHA) {
      if (y < markTop) markTop = y
      if (y > markBottom) markBottom = y
    }
  }
}
const mark = {
  left: minX,
  top: markTop,
  width: markEnd - minX,
  height: markBottom - markTop + 1,
}

// Inverse: anything that is not orange becomes white; alpha is untouched.
const inverse = Buffer.from(data)
for (let i = 0; i < inverse.length; i += 4) {
  const [r, , b] = [inverse[i], inverse[i + 1], inverse[i + 2]]
  const orange = r > 150 && r - b > 70
  if (!orange) {
    inverse[i] = 255
    inverse[i + 1] = 255
    inverse[i + 2] = 255
  }
}

const raw = { raw: { width: W, height: H, channels: 4 } }
const LOGO_WIDTH = 400
await sharp(data, raw)
  .extract(full)
  .resize({ width: LOGO_WIDTH })
  .webp({ quality: 86, alphaQuality: 90, effort: 6 })
  .toFile(root("public/images/logo/logo.webp"))
await sharp(inverse, raw)
  .extract(full)
  .resize({ width: LOGO_WIDTH })
  .webp({ quality: 86, alphaQuality: 90, effort: 6 })
  .toFile(root("public/images/logo/logo-inverse.webp"))

// Favicons: the mark centred on a square, with a margin.
async function square(size, { background, margin }) {
  const inner = Math.round(size * (1 - margin * 2))
  const markPng = await sharp(data, raw)
    .extract(mark)
    .resize({
      width: inner,
      height: inner,
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer()
  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: background ?? { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: markPng, gravity: "center" }])
    .png()
    .toBuffer()
}
const clear = { margin: 0.06 }
writeFileSync(root("public/favicon-32.png"), await square(32, clear))
writeFileSync(root("public/favicon-192.png"), await square(192, clear))
// iOS fills transparency with black, so the touch icon gets a white ground.
writeFileSync(
  root("public/apple-touch-icon.png"),
  await square(180, {
    margin: 0.14,
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
)

// favicon.ico: PNG images inside an ICO container (16, 32 and 48 px).
const sizes = [16, 32, 48]
const pngs = await Promise.all(sizes.map((s) => square(s, clear)))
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

const ratio = (full.width / full.height).toFixed(3)
console.log(
  `logo ${full.width}x${full.height} (ratio ${ratio}); mark ${mark.width}x${mark.height}`
)
console.log(
  `Set Logo width/height to ${LOGO_WIDTH}x${Math.round(LOGO_WIDTH / (full.width / full.height))}`
)
