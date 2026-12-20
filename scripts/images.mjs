// Builds web-ready images into public/img from assets-src.
// Run: node scripts/images.mjs
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const SRC = "assets-src";
const OUT = "public/img";
await mkdir(OUT, { recursive: true });

// Screenshots and banners: WebP at a few widths.
const sizes = {
  "crm-gallery": [800, 1600],
  "-poster": [800, 1600],
  "spoki-gallery": [400, 800],
  "spjm-gallery": [400, 800],
};
for (const file of await readdir(SRC)) {
  const key = Object.keys(sizes).find((k) => file.includes(k));
  if (!key) continue;
  const base = path.parse(file).name;
  for (const w of sizes[key]) {
    await sharp(path.join(SRC, file)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(OUT, `${base}-${w}.webp`));
  }
  console.log("ok", base);
}

// Portrait cut-out: remove the green spill left by the garden background.
const cut = path.join(SRC, "ayush-cutout.png");
const { data, info } = await sharp(cut).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
  if (a === 0) continue;
  const limit = Math.max(r, b);
  if (g > limit) data[i + 1] = limit; // classic green despill
  if (a < 140) data[i + 3] = 0; // drop the faint halo
}
const clean = sharp(data, { raw: info });
for (const w of [640, 800, 1100]) {
  await clean.clone().resize({ width: w }).webp({ quality: 85, alphaQuality: 90 }).toFile(path.join(OUT, `ayush-cutout-${w}.webp`));
}
await clean.clone().resize({ width: 1100 }).png({ compressionLevel: 9 }).toFile(path.join(OUT, "ayush-cutout-1100.png"));
console.log("ok portrait");
