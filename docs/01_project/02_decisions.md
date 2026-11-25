# Decision log

Newest entries go at the bottom. When a decision changes, add a new entry that names the one it replaces. Don't edit old entries.

| # | Date | Decision | Why | Replaces |
|---|---|---|---|---|
| D1 | 2026-11-25 | Domain is `mediaconsultants.co.ug`. Email is `info@mediaconsultants.co.ug`. | The two profiles disagreed (`.ug` and `.co.ug`). The client confirmed `.co.ug`. | |
| D2 | 2026-11-25 | The real-estate client is named **Jomayi Property Consultants**. | The profiles disagreed. The client chose this name. | |
| D3 | 2026-11-25 | Core values come from the 2026 profile: Respect, Creativity, Integrity, Excellence. | It's the newer document, and its values are clearer. | |
| D4 | 2026-11-25 | The About page has a leadership section with the four executives from the Standard Profile. | The client approved it. | |
| D5 | 2026-11-25 | The logo is a placeholder until the new one is delivered. | The new logo will keep the PC-and-mouse concept. | |
| D6 | 2026-11-25 | Use licensed stock photos chosen per section until real photography exists. | No client photos have been supplied. | |
| D7 | 2026-11-25 | Light (white) theme only. No dark mode at launch. | Client direction. Tokens are structured so dark mode can be added later. | Earlier "three directions" exploration |
| D8 | 2026-11-25 | Primary colour is blue `#4462EF`, within a full blue scale. | It's the "good blue" the client asked for, and it passes WCAG AA on white (4.95:1). | |
| D9 | 2026-11-25 | Typeface: **Host Grotesk** (variable, self-hosted). | Client choice. | |
| D10 | 2026-11-25 | Framework: **React Router v8 in framework mode with static prerendering** (`ssr: false`). | The client wants React but not Next.js, and wants the best SEO. Prerendering produces plain HTML per page. TanStack Start was considered but is more server-oriented than this site needs. See [../02_tech-stack/01_stack.md](../02_tech-stack/01_stack.md). | Next.js static export |
| D11 | 2026-11-25 | UI primitives come from **shadcn/ui** (owned source) on Tailwind v4. Site sections are our own components built on them. | Reusable, consistent, accessible, and we own the code. | |
| D12 | 2026-11-25 | Icons come from **Remix Icon** (`@remixicon/react`). | Client choice. | |
| D13 | 2026-11-25 | References are read.ai and eabbafrica.com, used for direction only. | Client direction: "we don't copy them, we refer to them." | |
| D14 | 2026-11-25 | Hosting is **Momentum Hosting** (cPanel or Plesk shared hosting, Kampala). We upload the static `build/client/` folder. | Client choice. | Cloudflare Pages default |
| D15 | 2026-11-25 | shadcn runs on **Base UI** primitives (`--base base`), not Radix. | Base UI has been stable since December 2025 (1.9 now), is shadcn's current default, and our page sections don't depend on Radix-specific examples. The client asked why not Base UI. | The Radix choice in D11's first draft |
| D16 | 2026-11-25 | The contact form posts to a small PHP script on the same host (`/api/contact.php`), not a third-party service. | Momentum supports PHP, visitor data stays in-house, and no extra account is needed. Web3Forms is the backup. | Web3Forms default |
| D17 | 2026-11-25 | Server rules (HTTPS, www redirect, caching, 404) live in `public/.htaccess`. | cPanel and Plesk hosts on Apache or LiteSpeed read `.htaccess`. | `_headers` and `_redirects` files |
| D18 | 2026-11-25 | Images are converted by a committed script (`pnpm images`, using `sharp`) from `assets-src/photos` to WebP at 640, 960 and 1440 px in `public/images`. The build itself does no image work. | Keeps the build simple and fast and CI free of native image tooling, while still serving small modern files. | The image pipeline in the first architecture draft |
| D19 | 2026-11-25 | Pexels stock photos are used until MCL supplies its own. Alt text describes what is pictured and never claims it shows MCL staff or clients. | The client approved stock for now. Honest alt text avoids misleading visitors and screen-reader users. | D6 (pending photos) |
