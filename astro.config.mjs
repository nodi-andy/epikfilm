import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import preact from "@astrojs/preact";
import { siteUrl } from "./src/core/config";

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  output: "server",
  adapter: cloudflare({
    imageService: "passthrough",
  }),
  vite: {
    plugins: [tailwindcss()],
    server: {
      host: true,
      allowedHosts: [".trycloudflare.com", "localhost", "127.0.0.1"],
    },
  },
  integrations: [preact(), sitemap()],
});
