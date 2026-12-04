# Deployment and operations

## Target: Momentum Hosting (cPanel or Plesk shared hosting)

The client hosts at [momentumhosting.cloud](https://momentumhosting.cloud/), a Kampala provider that sells cPanel, DirectAdmin and Plesk shared hosting, `.co.ug` domains and Zimbra email. The site is a folder of static files, so any of these plans can serve it. Nothing runs on the server except one small PHP script for the contact form.

What to confirm with the client (updates Q1):

- Is the plan cPanel or Plesk? Both are fine. Only the upload steps differ.
- Is the web server Apache or LiteSpeed? Both read `.htaccess`, which the plan below relies on. If it's plain nginx, the same rules need translating.
- Is the domain's DNS at Momentum Hosting?
- Can we get FTPS/SFTP credentials, or a cPanel API token, for automated uploads?
- Does the plan include free SSL (AutoSSL or Let's Encrypt)? It should.

## Build output

`npm run build` produces `build/client/`: static HTML, CSS, JS, images and everything from `public/`. **Upload the contents of `build/client/` into the domain's document root** (`public_html/` on cPanel, `httpdocs/` on Plesk). Ignore `build/server/`. It's a leftover stub and isn't deployed.

## Deploy methods

| Method | When to use |
|---|---|
| **Manual upload** (File Manager or FTP) | The first launch, or if automation isn't available. Zip `build/client/`, upload, extract. |
| **GitHub Actions → FTPS/SFTP** (default for updates) | CI builds the site, then uploads only the changed files with `SamKirkland/FTP-Deploy-Action` (or an `rsync`-over-SSH step if SSH is enabled). Credentials live in GitHub Secrets. |

Shared hosting rarely has Node, so the site is always built in CI or locally and never on the server.

Deploy order matters: upload `assets/` first, then the HTML files, so no page ever points at a missing file. The deploy action does this by default for a full sync.

## Server rules: `public/.htaccess`

Shipped in `public/`, so it lands in the document root with every build.

The rules live in [`public/.htaccess`](../../public/.htaccess). In short:

1. Redirect HTTP to HTTPS and `www` to the bare domain (301).
2. `DirectorySlash Off`, so `/about` is served straight from `/about/index.html`, and `/about/` redirects to `/about`. This keeps one URL per page, matching the canonical tags and the sitemap.
3. `ErrorDocument 404 /404.html` for a real 404 status.
4. File types for WebP, WOFF2 and module scripts, which some hosts do not know.
5. Caching: one year for fingerprinted `.js`, `.css` and `.woff2`; `no-cache` for HTML, XML and text; one week plus a day of `stale-while-revalidate` for photos (`.webp`, `.jpg`, `.svg`); one day for `.png`, `.ico` and `.pdf` (favicons, social image, capability statement).
6. Security headers, and compression: Brotli where the host has `mod_brotli`, gzip everywhere else (`text/javascript` included, which is what module scripts are served as).
7. Block dotfiles (except `.well-known`), `config*.php` and `.log` files.

Notes:

- The long cache applies to **hashed build assets** and fonts. Photos keep fixed names, so they get a week, not a year: a replaced photo reaches returning visitors within a week. The logo and favicon URLs carry `?v=` (`app/lib/asset-version.ts`), so a new logo shows at once. Bump that version whenever `npm run logo` is re-run.
- A `Content-Security-Policy` header is added after launch, once we know every origin the pages use. A wrong policy breaks pages, so it isn't included on day one.
- The rules above are the plan. **Test them on the real host before launch**, including the 404 status, the `www` redirect and trailing-slash behaviour. Hosts differ.

### The 404 page

React Router also writes `__spa-fallback.html`, which boots the app client-side. Apache would serve that with status 200, so we don't use it. Instead:

1. The 404 route is listed in `prerenderPaths()` as `/404`, so it is prerendered.
2. `scripts/postbuild.mjs` copies `build/client/404/index.html` to `build/client/404.html`.
3. `.htaccess` points `ErrorDocument 404` at it, and Apache sends the page with a **404 status**.

## Contact form: PHP script on the same host

Static pages can't send email, and a third-party form service would put visitors' data in someone else's hands. Momentum supports PHP, so the form posts JSON to `/api/contact.php`, a script shipped in `public/api/`.

Requirements for the script:

- Accept `POST` only, with JSON or form-encoded fields. Reply with JSON and the correct status codes.
- Validate and trim every field on the server with the same rules as the client (see [../04_pages/05_contact.md](../04_pages/05_contact.md)). Never trust the browser.
- **Prevent header injection:** strip newlines from name, email and subject before they touch mail headers. Use the visitor's address in `Reply-To`, never in `From`.
- Send from an address on the domain (`noreply@mediaconsultants.co.ug`) to the inbox from Q2, so mail passes SPF and DKIM. Prefer authenticated SMTP with a mailbox created for the purpose over PHP `mail()`, which often lands in spam.
- Honeypot field: if it's filled, return success and send nothing.
- Basic rate limit: at most 5 submissions per IP per hour, tracked in a small file outside the web root if the host allows, or in the script's own directory with a deny rule.
- Same-origin check on `Origin`/`Referer`. Add a hidden time-stamp check (reject submissions faster than 3 seconds).
- Credentials (SMTP user and password, recipient) live in a config file **outside** `public_html`, or in a file blocked by `.htaccess`. Never commit them. Commit `config.example.php` only.
- Log failures to a file the web can't read, and never echo internal errors to the visitor.

If Momentum turns out not to allow outgoing SMTP, the fallback is **Web3Forms**, a free form-to-email service that works from a static page. It's a worse privacy trade, so it's the backup, not the plan.

Local testing: PHP 8.5 is installed on the dev machine (via Laravel Herd). Point `MCL_CONTACT_CONFIG` at a config file with `'transport' => 'file'`, run `php -S 127.0.0.1:8099 -t public`, and post JSON to `/api/contact.php`. This was done on 2026-11-25 and confirmed: valid enquiries are accepted and written out; bad input returns 400 with the field names; a filled honeypot or a submission under 3 seconds returns a silent success and sends nothing; a foreign `Origin` returns 403; a name containing a line break plus `Bcc:` produces no extra header; the sixth request in an hour returns 429. **Not yet tested:** real delivery through Momentum's mail system (Phase 7).

## Environment variables (build time)

| Name | Used for |
|---|---|
| `VITE_SITE_URL` | `https://mediaconsultants.co.ug`, used for canonical URLs, Open Graph URLs and the sitemap |

Commit `.env.example`. Never commit `.env`. There's no form access key in the front-end build, because the PHP script holds the secrets server-side.

## CI (GitHub Actions)

On every push and PR: install, typecheck, lint and build, retrying the build once (see the known prerender issues in [01_stack.md](01_stack.md)). On a push to `main`, a second job uploads `build/client/` to the host over FTPS using repository secrets. Lighthouse CI and Playwright are added in Phase 2.

## Launch steps

The launch section of [CHECKLIST.md](../CHECKLIST.md) covers DNS, HTTPS, redirects, Search Console, the sitemap submission and analytics.

Before pointing DNS, upload the site to a temporary location (a subdomain such as `staging.mediaconsultants.co.ug`, or a folder) and run the full quality checklist there. Add `noindex` to the staging site so it doesn't compete with the real one.
