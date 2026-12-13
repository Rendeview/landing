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
      // baseURL: "/your-repo-name/", // Uncomment to match `base` above if deploying to a repo subpath
      preset: "static",
      prerender: {
        crawlLinks: true,
        routes: ["/"],
      },
    }),
  ],
});