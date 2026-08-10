#!/usr/bin/env bun
/**
 * Astro Cloudflare emits legacy_env in dist/server/wrangler.json; Wrangler 4.120+ rejects it.
 */
import { readFileSync, writeFileSync } from "node:fs";

const path = "dist/server/wrangler.json";
const config = JSON.parse(readFileSync(path, "utf8"));
if ("legacy_env" in config) {
  delete config.legacy_env;
  writeFileSync(path, `${JSON.stringify(config)}\n`);
  console.log("Removed legacy_env from dist/server/wrangler.json");
}
