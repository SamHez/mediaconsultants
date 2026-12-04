// Renders scripts/og/default.html to public/og/default.png (1200x630) using
// the Chrome or Edge already installed on the machine. Run: npm run og
// Re-run whenever the logo or tagline changes, then commit the PNG.

import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"

const source = fileURLToPath(new URL("./og/default.html", import.meta.url))
const outDir = fileURLToPath(new URL("../public/og", import.meta.url))
const output = `${outDir}/default.png`

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean)

const browser = candidates.find((path) => existsSync(path))
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH to its executable.")
  process.exit(1)
}

mkdirSync(outDir, { recursive: true })
execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=1200,630",
  "--virtual-time-budget=3000",
  `--screenshot=${output}`,
  pathToFileURL(source).href,
])
console.log(`Wrote ${output}`)
