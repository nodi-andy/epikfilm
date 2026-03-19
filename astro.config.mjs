import cloudflare from "@astrojs/cloudflare";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

const SITE_URL = process.env.SITE_URL;
if (!SITE_URL) {
  throw new Error(
    "Missing required env: SITE_URL must be set at build time (e.g. from .env or deploy script)",
  );
}

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  output: "server",
  adapter: cloudflare({
    imageService: "passthrough",
    prerenderEnvironment: "node",
  }),
  vite: {
    plugins: [tailwindcss()],
    server: {
      host: true,
      allowedHosts: [".asr.lat", "agents"],
    },
  },
  integrations: [preact(), sitemap()],
});
