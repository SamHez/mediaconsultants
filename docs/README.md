# Media Consultants Limited website: planning docs

This folder holds everything needed to build and maintain the website at **mediaconsultants.co.ug**. Read it in this order:

| Folder | What's in it |
|---|---|
| [00_context_and_content/](00_context_and_content/) | Client-supplied source material. The 2026 profile is the source of truth for copy; [MCL-Profile-2026.md](00_context_and_content/MCL-Profile-2026.md) is a readable copy of it. |
| [01_project/](01_project/) | The brief, the decision log and open questions for the client. |
| [02_tech-stack/](02_tech-stack/) | The stack, architecture, coding conventions, SEO, performance and accessibility, and deployment. |
| [03_design-system/](03_design-system/) | Principles, tokens, the component inventory, and imagery and icon rules. |
| [04_pages/](04_pages/) | The sitemap, plus one spec per page with sections, content sources and SEO fields. |
| [05_redesign/](05_redesign/) | The v2 redesign plan: critique, palette, type, page structure and phases. |
| [CHECKLIST.md](CHECKLIST.md) | Build progress. Tick items here as they are finished. |

## Rules that apply everywhere

1. **Build from the design system.** Every page is composed from components listed in [03_design-system/03_components.md](03_design-system/03_components.md). If something new is needed, add it there first, then build it.
2. **Use tokens only.** No hex values, raw Tailwind colours or arbitrary pixel values in components. See [03_design-system/02_tokens.md](03_design-system/02_tokens.md).
3. **Keep content separate from layout.** Copy and repeated data live in `app/content/`, not inside JSX.
4. **Every page ships with its SEO fields.** A page isn't done until its title, description, canonical URL, Open Graph image and structured data are in place.
5. **Update the checklist** in the same commit as the work.
