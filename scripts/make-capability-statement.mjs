// Builds public/downloads/mcl-capability-statement.pdf (two A4 pages) from the
// site's own content files, so the PDF never disagrees with the website (D41).
// Run: npm run capability. Re-run whenever site.ts, company.ts, services.ts or
// capability.ts change, then commit the PDF.
//
// The content is TypeScript with "~/" imports, so it is loaded through Vite's
// SSR module loader. The page is printed by the Chrome or Edge already
// installed on the machine, the same way scripts/make-og.mjs works.
//
// Colours match app/app.css (navy-900 #0F173D, orange-600 #D65B1A), written
// as hex because this HTML lives outside the site's Tailwind tokens.

import { execFileSync } from "node:child_process"
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

import { createServer } from "vite"

const root = fileURLToPath(new URL("..", import.meta.url))
const fileUrl = (path) => pathToFileURL(join(root, path)).href

// 1. Load the content through Vite so "~/" imports resolve.
const vite = await createServer({
  root,
  configFile: false,
  logLevel: "error",
  appType: "custom",
  server: { middlewareMode: true, hmr: false, ws: false },
  resolve: { alias: { "~": join(root, "app") } },
  optimizeDeps: { noDiscovery: true, include: [] },
})
const load = (path) => vite.ssrLoadModule(path)
const { site } = await load("/app/content/site.ts")
const company = await load("/app/content/company.ts")
const { pillars } = await load("/app/content/services.ts")
const { capabilityStatement: copy } = await load("/app/content/capability.ts")
await vite.close()

// 2. Build the page.
const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")

const h = copy.headings
const l = copy.labels

const glance = [
  [l.company, site.registration.legalName],
  [l.registration, site.registration.companyNumber],
  [l.tin, site.registration.tin],
  [l.classification, site.registration.classification],
  [
    l.team,
    `${site.registration.teamSize} media, creative, research and ICT professionals`,
  ],
  [l.office, site.address.full],
]

const contact = [
  [l.phone, site.phone.display],
  [l.email, site.email],
  [l.web, site.url.replace(/^https?:\/\//, "")],
  [l.office, site.address.full],
  [l.hours, site.hours.map((row) => `${row.days}: ${row.time}`).join(" · ")],
]

const definitionRows = (rows) =>
  rows
    .map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`)
    .join("")

const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>${esc(site.name)}: ${esc(copy.title)}</title>
<style>
  @font-face {
    font-family: "General Sans";
    src: url("${fileUrl("app/assets/fonts/general-sans/GeneralSans-Variable.woff2")}") format("woff2");
    font-weight: 200 700;
  }
  @font-face {
    font-family: "DM Sans";
    src: url("${fileUrl("node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2")}") format("woff2");
    font-weight: 100 1000;
  }
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body {
    font-family: "DM Sans", system-ui, sans-serif;
    font-size: 8.4pt;
    line-height: 1.42;
    color: #0f173d;
  }
  .page {
    width: 210mm;
    height: 297mm;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }
  .page:last-child { page-break-after: auto; break-after: auto; }
  .band {
    background: #0f173d;
    color: #fff;
    padding: 10mm 16mm 8mm;
  }
  .band .top { display: flex; justify-content: space-between; align-items: center; }
  .band img { height: 11mm; width: auto; }
  .band .tag { font-size: 8.5pt; color: rgba(255,255,255,.75); letter-spacing: .02em; }
  .rule { width: 14mm; height: 1.2mm; background: #d65b1a; border-radius: 1mm; margin: 6mm 0 3mm; }
  h1, h2, h3 { font-family: "General Sans", system-ui, sans-serif; font-weight: 500; color: #0f173d; letter-spacing: -.01em; }
  .band h1 { color: #fff; font-size: 24pt; line-height: 1.05; letter-spacing: -.02em; }
  .band .sub { margin-top: 2.5mm; font-size: 10pt; color: rgba(255,255,255,.8); }
  .body { flex: 1; padding: 7mm 16mm 0; display: flex; flex-direction: column; gap: 5mm; }
  h2 {
    font-size: 11.5pt;
    margin-bottom: 2mm;
    padding-bottom: 1.2mm;
    border-bottom: .3mm solid #dfe1e8;
  }
  h3 { font-size: 9.4pt; margin-bottom: 1mm; }
  .lead { font-size: 9.6pt; line-height: 1.5; }
  .split { display: grid; grid-template-columns: 1fr 62mm; gap: 8mm; align-items: start; }
  .glance { background: #f5f6fa; border-radius: 3mm; padding: 4mm 5mm; }
  .glance h2 { border: 0; padding: 0; margin-bottom: 2mm; }
  dl { display: grid; grid-template-columns: auto 1fr; column-gap: 3mm; row-gap: 1.6mm; }
  dt { color: #575d6f; }
  dd { font-weight: 500; }
  .glance dl { grid-template-columns: 1fr; row-gap: 0; }
  .glance dt { margin-top: 1.5mm; font-size: 7.6pt; }
  .stack { display: flex; flex-direction: column; gap: 2mm; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 6mm; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
  .grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; }
  .card { border: .3mm solid #dfe1e8; border-radius: 3mm; padding: 3mm 4mm; }
  .card ul { list-style: none; margin-top: 1mm; }
  .card li { padding-left: 3.2mm; position: relative; margin-top: .3mm; }
  .card li::before {
    content: ""; position: absolute; left: 0; top: 1.7mm;
    width: 1.3mm; height: 1.3mm; border-radius: 50%; background: #d65b1a;
  }
  .muted { color: #575d6f; }
  .num {
    display: inline-grid; place-items: center;
    width: 6mm; height: 6mm; border-radius: 1.5mm;
    border: .3mm solid #cacdd7; font-weight: 600; color: #0f173d; font-size: 8pt;
    margin-bottom: 2mm;
  }
  table { width: 100%; border-collapse: collapse; }
  th, td { text-align: left; vertical-align: top; padding: 1.6mm 3mm 1.6mm 0; border-bottom: .3mm solid #dfe1e8; }
  th { font-weight: 500; color: #575d6f; font-size: 7.8pt; }
  td.sector { font-weight: 500; color: #0f173d; width: 38mm; }
  td.clients { width: 60mm; }
  .person .name { font-weight: 600; color: #0f173d; }
  .foot {
    margin-top: auto;
    background: #0f173d;
    color: #fff;
    padding: 6mm 16mm 6mm;
  }
  .pagefoot {
    margin-top: auto;
    padding: 0 16mm 7mm;
    display: flex;
    justify-content: space-between;
    font-size: 7.5pt;
    color: #575d6f;
  }
  .foot h2 { color: #fff; border-color: rgba(255,255,255,.2); }
  .foot dl { grid-template-columns: 34mm 1fr; }
  .foot dt { color: rgba(255,255,255,.65); }
  .pageno { font-size: 7.5pt; color: rgba(255,255,255,.6); margin-top: 3mm; display: flex; justify-content: space-between; }
</style>
</head>
<body>

<section class="page">
  <header class="band">
    <div class="top">
      <img src="${fileUrl("public/images/logo/logo-inverse.webp")}" alt="${esc(site.name)}">
      <span class="tag">${esc(site.tagline)}</span>
    </div>
    <div class="rule"></div>
    <h1>${esc(copy.title)}</h1>
    <p class="sub">${esc(site.name)} · ${esc(site.address.city)}, ${esc(site.address.country)}</p>
  </header>

  <div class="body">
    <div class="split">
      <div class="stack">
        <p class="lead">${esc(copy.intro)}</p>
        <div>
          <h2>${esc(h.purpose)}</h2>
          <div class="stack">
            <p><strong>Purpose.</strong> ${esc(company.purpose.purpose)}</p>
            <p><strong>Vision.</strong> ${esc(company.purpose.vision)}</p>
            <p><strong>Mission.</strong> ${esc(company.purpose.mission)}</p>
          </div>
        </div>
      </div>
      <aside class="glance">
        <h2>${esc(h.glance)}</h2>
        <dl>${definitionRows(glance)}</dl>
      </aside>
    </div>

    <div>
      <h2>${esc(h.values)}</h2>
      <div class="grid-4">
        ${company.values
          .map(
            (v) =>
              `<div><h3>${esc(v.title)}</h3><p class="muted">${esc(v.description)}</p></div>`
          )
          .join("")}
      </div>
    </div>

    <div>
      <h2>${esc(h.services)}</h2>
      <div class="grid-2">
        ${pillars
          .map(
            (p) =>
              `<div class="card"><h3>${esc(p.title)}</h3><ul>${p.services
                .map(
                  (s) =>
                    `<li>${esc(s.name.charAt(0).toUpperCase() + s.name.slice(1))}</li>`
                )
                .join("")}</ul></div>`
          )
          .join("")}
      </div>
    </div>
  </div>

  <footer class="pagefoot"><span>${esc(site.name)} · ${esc(copy.title)}</span><span>1 / 2</span></footer>
</section>

<section class="page">
  <div class="body" style="padding-top: 10mm">
    <div>
      <h2>${esc(h.why)}</h2>
      <div class="grid-2">
        ${company.advantages
          .map(
            (a) =>
              `<div><h3>${esc(a.title)}</h3><p class="muted">${esc(a.description)}</p></div>`
          )
          .join("")}
      </div>
    </div>

    <div>
      <h2>${esc(h.process)}</h2>
      <div class="grid-4">
        ${company.process
          .map(
            (step, i) =>
              `<div><span class="num">${i + 1}</span><h3>${esc(step.title)}</h3><p class="muted">${esc(step.description)}</p></div>`
          )
          .join("")}
      </div>
    </div>

    <div>
      <h2>${esc(h.clients)}</h2>
      <table>
        <thead><tr><th>Sector</th><th>Clients</th><th>What we did</th></tr></thead>
        <tbody>
          ${company.clientSectors
            .map(
              (s) =>
                `<tr><td class="sector">${esc(s.sector)}</td><td class="clients">${s.clients
                  .map(esc)
                  .join(
                    "<br>"
                  )}</td><td class="muted">${esc(s.scope)}</td></tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div>
      <h2>${esc(h.media)}</h2>
      <p>${esc(h.mediaLead)}</p>
    </div>

    <div>
      <h2>${esc(h.team)}</h2>
      <div class="grid-4">
        ${company.team
          .map(
            (p) =>
              `<div class="person"><p class="name">${esc(p.name)}</p><p class="muted">${esc(p.title)}</p></div>`
          )
          .join("")}
      </div>
    </div>
  </div>

  <footer class="foot">
    <h2>${esc(h.contact)}</h2>
    <dl>${definitionRows(contact)}</dl>
    <div class="pageno"><span>${esc(site.name)} · Reg. No. ${esc(site.registration.companyNumber)} · TIN ${esc(site.registration.tin)}</span><span>2 / 2</span></div>
  </footer>
</section>

</body>
</html>`

// 3. Print it.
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

const work = mkdtempSync(join(tmpdir(), "mcl-capability-"))
const source = join(work, "capability-statement.html")
writeFileSync(source, html)

const outDir = join(root, "public", "downloads")
const output = join(outDir, "mcl-capability-statement.pdf")
mkdirSync(outDir, { recursive: true })

try {
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      `--user-data-dir=${join(work, "profile")}`,
      `--print-to-pdf=${output}`,
      pathToFileURL(source).href,
    ],
    { stdio: "ignore" }
  )
} finally {
  if (process.env.KEEP_HTML) console.log(`HTML kept at ${source}`)
  else rmSync(work, { recursive: true, force: true })
}

const pages = (
  readFileSync(output, "latin1").match(/\/Type\s*\/Page[^s]/g) ?? []
).length
console.log(`Wrote ${output} (${pages} page${pages === 1 ? "" : "s"})`)
if (pages !== 2) {
  console.error("Expected 2 pages. Shorten the copy or adjust the layout.")
  process.exit(1)
}
