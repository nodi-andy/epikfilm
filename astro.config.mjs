import node from "@astrojs/node";
import preact from "@astrojs/preact";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Pick up .env for this config file too (bun does it on its own, npm/node do not).
// Variables that are already set win over the file.
try {
  process.loadEnvFile();
} catch {
  // no .env file: the environment has to provide the values
}

const SITE_URL = process.env.SITE_URL;
if (!SITE_URL) {
  throw new Error(
    "Missing required env: SITE_URL must be set at build time (e.g. from .env or the Docker build arg)",
  );
}

// https://astro.build/config
export default defineConfig({
  site: SITE_URL,
  // Astro 7 defaults to "jsx" compression, which drops the space between a text
  // node and a following inline element (footer "2026" + "epik film").
  compressHTML: true,
  output: "server",
  // Standalone Node server (dist/server/entry.mjs). Listens on HOST / PORT,
  // which is what Cloud Run expects.
  adapter: node({ mode: "standalone" }),
  // Addresses of earlier versions of the site: News is the start page now and
  // the team is a section of "Über uns".
  redirects: {
    "/news": "/",
    "/en/news": "/en",
    "/team": "/ueber-uns#team",
    "/en/team": "/en/about-us#team",
  },
  security: {
    // Hosts that may set the request origin (Astro.url, robots.txt, hreflang).
    // Cloud Run terminates TLS and forwards Host + X-Forwarded-Proto; without
    // this list Astro ignores both and answers as http://localhost.
    allowedDomains: [
      { hostname: new URL(SITE_URL).hostname },
      { hostname: "**.run.app" },
      { hostname: "localhost" },
      { hostname: "127.0.0.1" },
    ],
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [preact(), sitemap()],
});
