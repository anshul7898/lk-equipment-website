// Builds the static GitHub Pages export into ./out.
//
// A static export cannot run src/proxy.ts, its metadata routes (robots,
// sitemap) must be marked force-static, and it cannot use Cache Components. So
// for this build only, the proxy is moved aside, the flag is appended to those
// two files, the "use cache" directives are removed (the values they cache,
// the current year and today's valid certificates, are fixed at build time
// instead), and the product routes lose their `instant` setting, which only
// exists with Cache Components. Everything is put back afterwards, even if the
// build fails.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, renameSync, statSync, writeFileSync } from "node:fs";
import { copyFile, writeFile } from "node:fs/promises";
import path from "node:path";

const proxy = "src/proxy.ts";
const parked = "src/proxy.ts.pages-off";
const metadataRoutes = ["src/app/robots.ts", "src/app/sitemap.ts"];
const cachedFiles = ["src/app/quality/page.tsx", "src/components/site-footer.tsx"];
const instantRoutes = [
  "src/app/products/[category]/page.tsx",
  "src/app/products/[category]/[sub]/page.tsx",
  "src/app/products/[category]/[sub]/[product]/page.tsx",
];
const originals = new Map();

if (existsSync(proxy)) renameSync(proxy, parked);
for (const file of metadataRoutes) {
  const source = readFileSync(file, "utf8");
  originals.set(file, source);
  writeFileSync(file, `${source}\nexport const dynamic = "force-static";\n`);
}

for (const file of cachedFiles) {
  const source = readFileSync(file, "utf8");
  originals.set(file, source);
  writeFileSync(file, source.replace(/^\s*"use cache";\n/m, "").replace(/^\s*cacheLife\([^)]*\);\n/m, ""));
}

for (const file of instantRoutes) {
  const source = readFileSync(file, "utf8");
  originals.set(file, source);
  writeFileSync(file, source.replace(/^export const instant = false;\n/m, ""));
}

let status = 1;
try {
  const result = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: { ...process.env, GITHUB_PAGES: "true" },
  });
  status = result.status ?? 1;
  if (status === 0) writeFileSync("out/.nojekyll", "");
} finally {
  for (const [file, source] of originals) writeFileSync(file, source);
  if (existsSync(parked)) renameSync(parked, proxy);
}
if (status === 0) status = await writePhotoSizes();
process.exit(status);

/**
 * GitHub Pages has no image optimiser, so without this every phone would
 * download each photo at its full 1600 px. For each photo in out/images this
 * writes a copy at every width the Pages build asks for (the Pages image
 * settings in next.config.ts, minus 1600, which is the original), named
 * photo.w640.webp and so on (see src/lib/image-loader.ts). A photo narrower
 * than a width, or one that would not come out smaller than the original,
 * gets a plain copy of the original (never enlarged, never heavier). Copies are
 * saved at quality 80: higher settings made downscaled copies heavier than the
 * 1600 px originals they come from.
 */
async function writePhotoSizes() {
  const WIDTHS = [128, 256, 384, 640, 828, 1200];
  const QUALITY = 80;
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.error("sharp is not installed (it comes with Next.js), so the GitHub Pages photo sizes cannot be made.");
    return 1;
  }
  const photos = readdirSync("out/images", { recursive: true })
    .map(String)
    .filter((f) => f.endsWith(".webp") && !/\.w\d+\.webp$/.test(f))
    .map((f) => path.join("out/images", f));
  let written = 0;
  for (const photo of photos) {
    const { width = 0, size = 0 } = await sharp(photo).metadata();
    const originalBytes = size || statSync(photo).size;
    await Promise.all(
      WIDTHS.map(async (w) => {
        const target = photo.replace(/\.webp$/, `.w${w}.webp`);
        written++;
        if (w >= width) return copyFile(photo, target);
        const smaller = await sharp(photo).resize({ width: w }).webp({ quality: QUALITY, effort: 4 }).toBuffer();
        return smaller.length < originalBytes ? writeFile(target, smaller) : copyFile(photo, target);
      }),
    );
  }
  console.log(`Wrote ${written} smaller photo copies for ${photos.length} photos.`);
  return 0;
}
