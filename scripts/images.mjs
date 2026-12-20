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

// Portrait: black-and-white studio photo, used uncut in an editorial frame.
const portrait = path.join(SRC, "ayush-portrait-bw.jpg");
const crops = {
  // 4:5 hero frame, centred on the face
  "ayush-portrait": { box: { left: 226, top: 254, width: 800, height: 1000 }, widths: [500, 800], jpg: 800 },
  // square for About
  "ayush-square": { box: { left: 0, top: 0, width: 1254, height: 1254 }, widths: [700, 1100] },
  // face for the small talk-card avatar
  "ayush-face": { box: { left: 380, top: 330, width: 500, height: 500 }, widths: [192] },
};
for (const [name, c] of Object.entries(crops)) {
  for (const w of c.widths) {
    await sharp(portrait).extract(c.box).resize({ width: w }).webp({ quality: name === "ayush-portrait" ? 72 : 84 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  if (c.jpg) await sharp(portrait).extract(c.box).resize({ width: c.jpg }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(OUT, `${name}-${c.jpg}.jpg`));
}
console.log("ok portrait");

// Hero cut-out: Vision foreground mask of the same photo (made by scripts/cutout.swift), trimmed to the subject.
{
  const raw = path.join(SRC, "ayush-cutout-raw.png");
  const clean = await cleanCutout(raw);
  const trimmed = await sharp(clean.data, { raw: clean.info }).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
  for (const w of [560, 720, 900]) {
    await sharp(trimmed.data).resize({ width: w }).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(OUT, `ayush-cutout-${w}.webp`));
  }
  console.log("ok cutout", trimmed.info.width, trimmed.info.height);
}

/**
 * Cleans the Vision mask so the cut-out sits on the orange without seams:
 * - edges take the colour of the nearest solid pixel, so no light halo from the old background shows around hair and ears;
 * - the soft edge is pulled in by about a pixel;
 * - the bottom rows, where the photo ends, are made solid so the round mask, not a fade, ends the shirt.
 */
async function cleanCutout(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const px = Buffer.from(data);
  const SOLID = 250;
  // Spread solid colour outward into the edge band, a few pixels deep.
  let known = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) known[i] = px[i * 4 + 3] >= SOLID ? 1 : 0;
  for (let pass = 0; pass < 8; pass++) {
    const next = known.slice();
    for (let y = 1; y < H - 1; y++)
      for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        if (known[i] || px[i * 4 + 3] === 0) continue;
        let r = 0, g = 0, b = 0, n = 0;
        for (const j of [i - 1, i + 1, i - W, i + W, i - W - 1, i - W + 1, i + W - 1, i + W + 1])
          if (known[j]) { r += px[j * 4]; g += px[j * 4 + 1]; b += px[j * 4 + 2]; n++; }
        if (n) { px[i * 4] = r / n; px[i * 4 + 1] = g / n; px[i * 4 + 2] = b / n; next[i] = 1; }
      }
    known = next;
  }
  // Choke the edge slightly.
  for (let i = 3; i < px.length; i += 4) px[i] = Math.max(0, Math.min(255, Math.round((px[i] - 70) * (255 / 185))));
  // Solid bottom: the photo's own pixels are there, only the mask fades; take the alpha from just above the fade.
  const from = H - 10;
  for (let y = from + 1; y < H; y++)
    for (let x = 0; x < W; x++) px[(y * W + x) * 4 + 3] = px[(from * W + x) * 4 + 3];
  return { data: px, info: { width: W, height: H, channels: 4 } };
}
