#!/usr/bin/env node
/**
 * Prepares a photo for the website the same way the existing images were made:
 * WebP, longest side at most 1600 px, lightly sharpened, quality 90, plus a tiny blurred preview.
 * It writes public/images/<folder>/<name>.webp and prints the entry to paste
 * into the matching list in src/data/images.generated.ts.
 *
 *   npm run add-image -- --folder gallery --name playgrounds-24 \
 *     --alt "Multiplay station with two slides in a school playground" photo.jpg
 *
 * Folders: products, gallery, site, videos. Uses sharp, which is installed
 * with Next.js.
 */
import { existsSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

const FOLDERS = ["products", "gallery", "site", "videos"];
const MAX_SIDE = 1600;

function stop(message) {
  console.error(message);
  console.error('Usage: npm run add-image -- --folder <products|gallery|site|videos> --name <kebab-case-name> --alt "<what the photo shows>" <file>');
  process.exit(1);
}

const { values, positionals } = parseArgs({
  options: { folder: { type: "string" }, name: { type: "string" }, alt: { type: "string" } },
  allowPositionals: true,
});

const input = positionals[0];
if (!input) stop("Give the photo to convert.");
if (!existsSync(input)) stop(`File not found: ${input}`);
if (!values.folder || !FOLDERS.includes(values.folder)) stop(`--folder must be one of: ${FOLDERS.join(", ")}.`);
if (!values.name || !/^[A-Za-z0-9_-]+$/.test(values.name)) stop("--name must use letters, digits and hyphens only, for example arch-swing-4.");
const alt = (values.alt ?? "").trim();
if (values.folder !== "videos" && alt.length < 10) stop('--alt must describe what the photo shows, for example "Two-seater FRP see-saw in a park".');

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  stop("sharp is not installed. Run npm install first (it comes with Next.js).");
}

const root = path.resolve(import.meta.dirname, "..");
const src = `/images/${values.folder}/${values.name}.webp`;
const out = path.join(root, "public", src);
if (existsSync(out)) stop(`${path.relative(root, out)} already exists. Choose another --name.`);
await mkdir(path.dirname(out), { recursive: true });

const base = sharp(input).autoOrient().flatten({ background: "#ffffff" });
const info = await base
  .clone()
  .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true })
  // The same mild unsharp mask as the existing photos: crisper edges without lifting compression noise in flat areas.
  .sharpen({ sigma: 0.8, m1: 0.6, m2: 2.4, x1: 2, y2: 10, y3: 16 })
  .webp({ quality: 90, effort: 6 })
  .toFile(out);
const blur = await base.clone().resize({ width: 16, height: 16, fit: "inside" }).webp({ quality: 40 }).toBuffer();

const entry = {
  src,
  width: info.width,
  height: info.height,
  blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  alt,
};

console.log(`Saved ${path.relative(root, out)} (${info.width} x ${info.height}, ${Math.round(info.size / 1024)} KB).`);
console.log("Paste this entry into the right list in src/data/images.generated.ts:\n");
console.log(`${JSON.stringify(entry, null, 2)},`);
