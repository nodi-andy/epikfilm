#!/usr/bin/env bun
/**
 * Fail on raw raster <img> in .astro / .tsx / .jsx.
 * Allowed: .svg sources, and a preceding `allow-raw-img` comment marker.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const SRC = join(ROOT, "src");
const EXT = [".astro", ".tsx", ".jsx"];
const RASTER_EXT = /\.(png|jpe?g|webp|gif|avif|bmp|tiff?)([?#].*)?$/i;
const IMG_TAG = /<img\b[^>]*>/gi;
const ALLOW_MARKER = /allow-raw-img/;

/** @param {string} dir */
function walk(dir) {
  /** @type {string[]} */
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist" || name === ".astro") continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (EXT.some((e) => name.endsWith(e))) out.push(p);
  }
  return out;
}

/**
 * @param {string} content
 * @param {string} file
 */
function findViolations(content, file) {
  /** @type {string[]} */
  const hits = [];
  const matches = content.matchAll(IMG_TAG);
  for (const match of matches) {
    const tag = match[0];
    const idx = match.index ?? 0;
    const before = content.slice(Math.max(0, idx - 200), idx);
    if (ALLOW_MARKER.test(before)) continue;

    const srcMatch = tag.match(/\bsrc\s*=\s*(?:\{([^}]*)\}|"([^"]*)"|'([^']*)')/i);
    const srcExpr = (srcMatch?.[1] ?? srcMatch?.[2] ?? srcMatch?.[3] ?? "").trim();
    if (/\.svg\b/i.test(srcExpr) && !RASTER_EXT.test(srcExpr)) continue;

    const lineNum = content.slice(0, idx).split(/\r?\n/).length;
    hits.push(`${relative(ROOT, file)}:${lineNum}: raw <img> (use AstralImage or allow-raw-img)`);
  }
  return hits;
}

const files = walk(SRC);
/** @type {string[]} */
const violations = [];
for (const file of files) {
  const content = readFileSync(file, "utf8");
  violations.push(...findViolations(content, file));
}

if (violations.length) {
  console.error(`check-no-raw-img failed:\n${violations.map((v) => `  ${v}`).join("\n")}`);
  process.exit(1);
}

console.log(`check-no-raw-img: ok (${files.length} files)`);
