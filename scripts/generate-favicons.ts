/**
 * Builds white-backed square favicons from the header logo.
 * Run: bun run generate:favicons
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const logoPath = path.join(root, "src/features/layout/images/logo.png");
const outDir = path.join(root, "public");

async function squareOnWhite(): Promise<Buffer> {
  const meta = await sharp(logoPath).metadata();
  const w = meta.width ?? 1;
  const h = meta.height ?? 1;
  const side = Math.max(w, h);
  const top = Math.floor((side - h) / 2);
  const bottom = Math.ceil((side - h) / 2);
  const left = Math.floor((side - w) / 2);
  const right = Math.ceil((side - w) / 2);

  return sharp(logoPath)
    .flatten({ background: { r: 255, g: 255, b: 255 } })
    .extend({
      top,
      bottom,
      left,
      right,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    })
    .png()
    .toBuffer();
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const square = await squareOnWhite();

  const outputs: [string, number][] = [
    ["favicon-32.png", 32],
    ["favicon-192.png", 192],
    ["apple-touch-icon.png", 180],
  ];

  for (const [name, size] of outputs) {
    await sharp(square).resize(size, size).png().toFile(path.join(outDir, name));
  }

  console.log("Wrote", outputs.map(([n]) => n).join(", "), "to public/");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
