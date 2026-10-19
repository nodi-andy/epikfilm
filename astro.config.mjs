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
  // Astro 7 defaults to "jsx" compression, which drops the space between a text
  // node and a following inline element (footer "2026" + "epik film").
  compressHTML: true,
  output: "server",
  adapter: cloudflare({
    // Build-time sharp transforms so AstralImage widths/srcset work on prerender.
    imageService: "compile",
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
