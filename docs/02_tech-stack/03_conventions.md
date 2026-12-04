# Coding conventions

These rules keep the codebase consistent no matter who (or which agent) writes the next file.

## Reuse before you write

1. Check the [component inventory](../03_design-system/03_components.md) before creating anything.
2. If a component is close, **extend it with a variant** (via `cva`) rather than copying it.
3. If nothing fits, add the new component to the inventory first (name, layer, purpose), then build it.
4. Never style a one-off on a page. If a page needs a new look, it becomes a variant or a block.

## Styling

- Use **semantic token classes only**: `bg-primary`, `text-muted-foreground`, `border-border`, `bg-surface-subtle`.
  - ✅ `text-muted-foreground`
  - ❌ `text-gray-500`, `text-[#585B62]`, `style={{ color: … }}`
- Use **no arbitrary values** (`mt-[37px]`). If a value is missing, add a token in `app/app.css`.
- Merge classes with `cn()`, never string concatenation.
- `className` on a shared component is for **layout only** (margin, width, grid placement). Use variants for anything visual.
- Space siblings with `gap-*`, not `space-y-*` or per-child margins.
- Use `size-*` when width equals height.
- Section spacing and widths come from `<Section>` and `<Container>`. Never pad a page section by hand.

## Components

- **Files** are kebab-case (`service-card.tsx`). **Exports** are PascalCase, named exports only, with no default exports, except route modules, which React Router requires.
- One component per file. Small private sub-components may live in the same file.
- Props are typed with a `type`, named `<Component>Props`. Extend native props where it makes sense (`React.ComponentProps<"section">`).
- Every interactive element is keyboard accessible and has a visible focus state, which the tokens already provide.
- Icon-only buttons need an `aria-label`. Decorative icons get `aria-hidden`.

## Content

- **No copy in components.** Text, lists and links come from `app/content/` or from props.
- Copy follows the [writing rules](../03_design-system/01_principles.md#writing). British spelling ("organisation", "programme") to match the client's documents.
- Never invent metrics, quotes, logos or client results. If a fact isn't in the source docs or approved by the client, it doesn't ship.

## Routes

Every route module exports:

```ts
export const meta: Route.MetaFunction = () =>
  buildMeta({ title, description, path: "/about", image: "/og/about.png" });

export default function About() { /* compose blocks */ }
```

Route components contain composition only. Logic and data shaping go in `lib/` or in the loader.

## Imports

- **Exception:** `react-router.config.ts` loads before Vite sets up the `~/` alias, so anything it imports (today `app/lib/site-routes.ts` and `app/content/services.ts`) must use **relative** imports and must not import `~/` modules.
- shadcn's `cn()` comes from the `cn` package, re-exported by `~/lib/utils`. Import it from `~/lib/utils` in our own code.
- Use the path alias the template sets up (`~/`) everywhere. Configure `components.json` with the same alias so shadcn writes matching imports.
- Order imports as: external packages, then `~/` imports, then relative imports. Prettier and ESLint enforce this.

## Git

- Branches: `feat/<scope>`, `fix/<scope>`, `docs/<scope>`, `chore/<scope>`.
- Commits use Conventional Commits, for example `feat(home): add process steps block`.
- One logical change per commit. Update [CHECKLIST.md](../CHECKLIST.md) in the same commit.
- Before every push, `npm run check` must pass: typecheck, lint and build.
