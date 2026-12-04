import { reactRouter } from "@react-router/dev/vite"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    watch: {
      // Prerendering and typegen write these files while the dev server runs.
      ignored: ["**/build/**", "**/.react-router/**"],
    },
  },
  // Bundle the icon packs into the server build so only the icons we use are
  // included. Left external, Node loads all ~15,000 icon modules at prerender.
  ssr: {
    noExternal: ["@hugeicons/core-free-icons", "@hugeicons/react"],
  },
  // Scan every app file when `npm run dev` starts, so all dependencies are
  // pre-bundled up front. Otherwise Vite finds them page by page (the contact
  // form's libraries only on /contact), re-bundles mid-request, and the page
  // fails with "Failed to fetch dynamically imported module" until reloaded.
  optimizeDeps: {
    entries: ["app/**/*.{ts,tsx}"],
  },
})
