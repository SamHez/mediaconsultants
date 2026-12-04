// Serves build/client the way the Apache host will: clean URLs without a
// trailing slash, gzip for text files, long caching for fingerprinted assets,
// and a real 404 status. Run: npm run build && npm run preview
// It is a stand-in for local checks and Lighthouse. It does not read .htaccess.

import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import { extname, join, normalize } from "node:path"
import { fileURLToPath } from "node:url"
import { createGzip } from "node:zlib"

const root = fileURLToPath(new URL("../build/client", import.meta.url))
const port = Number(process.env.PORT ?? 4173)

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
  ".php": "text/plain",
}
const compressible = new Set([
  ".html",
  ".css",
  ".js",
  ".json",
  ".svg",
  ".xml",
  ".txt",
])

function resolve(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath)).replace(/^([/\\])+/, "")
  const direct = join(root, clean)
  if (!direct.startsWith(root)) return null
  if (existsSync(direct) && statSync(direct).isFile()) return direct
  const index = join(direct, "index.html")
  return existsSync(index) ? index : null
}

createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost")
  // /about/ -> /about, matching public/.htaccess
  if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    res.writeHead(301, { Location: url.pathname.slice(0, -1) + url.search })
    return res.end()
  }

  let file = resolve(url.pathname)
  let status = 200
  if (!file) {
    file = join(root, "404.html")
    status = 404
  }

  const ext = extname(file)
  const headers = {
    "Content-Type": types[ext] ?? "application/octet-stream",
    "Cache-Control": /\/assets\//.test(file.replace(/\\/g, "/"))
      ? "public, max-age=31536000, immutable"
      : "no-cache",
  }
  const gzip =
    compressible.has(ext) &&
    /\bgzip\b/.test(req.headers["accept-encoding"] ?? "")
  if (gzip) headers["Content-Encoding"] = "gzip"
  headers.Vary = "Accept-Encoding"

  res.writeHead(status, headers)
  const stream = createReadStream(file)
  if (gzip) stream.pipe(createGzip()).pipe(res)
  else stream.pipe(res)
}).listen(port, "127.0.0.1", () => {
  console.log(`Preview at http://127.0.0.1:${port}`)
})
