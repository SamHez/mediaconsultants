import { reactRouter } from "@react-router/dev/vite"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  // Bundle the icon packs into the server build so only the icons we use are
  // included. Left external, Node loads all ~15,000 icon modules at prerender.
  ssr: {
    noExternal: ["@hugeicons/core-free-icons", "@hugeicons/react"],
  },
})
