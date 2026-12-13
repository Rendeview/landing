import { defineConfig } from "vite";
import { nitro } from "nitro/vite";
import { solidStart } from "@solidjs/start/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // base: "/your-repo-name/", // Uncomment and set your repo name if not using a custom domain
  plugins: [
    solidStart(),
    tailwindcss(),
        nitro({
      // "static" crashes the build (it has no server entry). "node-server" plus
      // prerender still writes the full static site to .output/public.
      preset: "node-server",
      prerender: {
        crawlLinks: true,
        routes: ["/", "/about"],
      },
}),
    
  ],
});