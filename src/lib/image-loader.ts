/**
 * Image loader for the static GitHub Pages build, which has no image
 * optimiser. scripts/build-pages.mjs saves a smaller copy of every photo in
 * /images at each width of the Pages image settings in next.config.ts, named
 * photo.w640.webp and so on, so a phone gets a 640 px photo instead of the
 * 1600 px original. The largest width, and anything outside /images, is the
 * original file.
 */
const LARGEST = 1600;

export default function imageLoader({ src, width }: { src: string; width: number }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (width >= LARGEST || !src.startsWith("/images/") || !src.endsWith(".webp")) return `${base}${src}`;
  return `${base}${src.slice(0, -".webp".length)}.w${width}.webp`;
}
