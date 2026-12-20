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
  "crm-web": [800, 1600, 2000], // homepage CRM row, from Safari captures with the browser bar cropped off
  "-poster": [800, 1600],
  "spoki-gallery": [400, 800],
  "spjm-gallery": [400, 800],
  // 264px-wide captures, so both sizes stay 264 wide. 1 and 4 have the tester's name, email and phone
  // replaced with Ayush's in Poppins (the app's font) before they were saved here.
  "vahansetu-gallery": [400, 800],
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
  const trimmed = await sharp(raw).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
  for (const w of [560, 720, 900]) {
    await sharp(trimmed.data).resize({ width: w }).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(OUT, `ayush-cutout-${w}.webp`));
  }
  console.log("ok cutout", trimmed.info.width, trimmed.info.height);
}

