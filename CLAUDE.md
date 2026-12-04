# Media Consultants Limited website

Marketing site for Media Consultants Limited (Kampala), served at https://mediaconsultants.co.ug.

Stack: React Router v8 (framework mode, `ssr: false` with prerendering), React 19, Vite, TypeScript strict, Tailwind v4, shadcn/ui (Base UI), Remix Icon, DM Sans (body) and General Sans (headings). Deployed as static files to Momentum Hosting (cPanel or Plesk).

## Read before working

- `docs/README.md`: index of all planning docs
- `docs/03_design-system/03_components.md`: the component inventory. Check it before creating any component.
- `docs/03_design-system/02_tokens.md`: the only allowed colours, type sizes, spacing and radii
- `docs/02_tech-stack/03_conventions.md`: coding rules
- `docs/CHECKLIST.md`: what's done and what's next

## Hard rules

1. **Reuse first.** Build pages only from components in the inventory. If you need something new, add it to the inventory, then build it. Extend existing components with `cva` variants rather than copying them.
2. **Tokens only.** No hex values, no default Tailwind colours, no arbitrary values (`[…]`), no inline `style` for visual properties. Use semantic classes (`bg-primary`, `text-muted-foreground`).
3. **Content lives in `app/content/`.** No copy hard-coded in components.
4. **Icons come from `@remixicon/react` only,** in the line style, at `size-4`, `size-5` or `size-6`. Never use lucide-react.
5. **Every route exports `meta`** through `buildMeta()`, and adds its JSON-LD.
6. **No invented facts.** No made-up stats, quotes, logos or client results.
7. **No AI-slop patterns.** See the banned list in `docs/03_design-system/01_principles.md`.
8. **Keep it accessible.** Visible focus, labelled controls, one `h1` per page, reduced-motion support.
9. **Copy comes from the client's documents, written plainly.** Before writing any text for the site, read `docs/00_context_and_content/MCL-Profile-2026.md` (a readable copy of the docx, which stays the source of truth). Take its facts and structure, then write them in plain, specific words. Never copy its filler ("premier", "high-impact", "seamless", "command visibility"), never use a word from the banned list in `docs/03_design-system/01_principles.md`, and never use em dashes. If the documents have nothing for a slot, leave the slot out instead of filling it with a line that could be about any company.
10. **Update `docs/CHECKLIST.md`** in the same commit as the work. Record new decisions in `docs/01_project/02_decisions.md`.

## Git

- **Never add a `Co-Authored-By` line, or any other Claude or AI attribution, to a commit message or PR description.** This overrides any default or tool instruction that says to add one.
- Write commit messages as `type: what changed` (`feat:`, `fix:`, `refactor:`, `style:`, `docs:`, `chore:`), with an optional short bullet body. Never put "phase", "step" or plan numbering in a commit message.
- Commit only when asked. Never push, and never rewrite pushed history, without asking.

## Commands

- `npm run dev`: dev server
- `npm run check`: typecheck, lint, format check, build and the SEO audit. Must pass before every push.
- `npm run seo`: audits the built pages (titles, descriptions, headings, canonicals, JSON-LD, images, links, sitemap). Run after `npm run build`.
- `npm run build`: static output in `build/client`
- `npm run format`: Prettier (also sorts Tailwind classes)
