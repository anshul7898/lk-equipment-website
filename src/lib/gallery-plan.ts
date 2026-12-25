import type { ImageAsset } from "@/data/images.generated";

/** A gallery photo. `blurDataURL` is left out for photos that load lazily (see galleryProps). */
export type GalleryPhoto = Omit<ImageAsset, "blurDataURL"> & { blurDataURL?: string };
export type GalleryEntry = { image: GalleryPhoto; filter: string };

/** Space under each photo (mb-3 / md:mb-4), as a share of the column width. */
const GAP = 0.065;

/**
 * The photos that open each column of the masonry when it has `columns`
 * columns. CSS columns fill top to bottom, so the photos at the top of the
 * second, third and fourth columns are far down the list, yet on screen as
 * soon as the page opens. Columns are balanced: the browser picks the lowest
 * column height that fits every photo without splitting one, and the photo
 * shapes are known, so the same search finds where each column starts.
 */
function columnStarts(items: { image: { width: number; height: number } }[], columns: number): number[] {
  const heights = items.map((i) => i.image.height / i.image.width + GAP);
  const pack = (limit: number) => {
    const starts = [0];
    let used = 0;
    heights.forEach((h, i) => {
      if (used > 0 && used + h > limit) {
        starts.push(i);
        used = 0;
      }
      used += h;
    });
    return starts;
  };
  let low = Math.max(0, ...heights);
  let high = heights.reduce((a, b) => a + b, 0);
  for (let step = 0; step < 30; step++) {
    const mid = (low + high) / 2;
    if (pack(mid).length <= columns) high = mid;
    else low = mid;
  }
  return pack(high);
}

/**
 * How the photos load when the gallery opens the page. Eager: the first `lead`
 * photos and the photo at the top of every column at two, three and four
 * columns. High priority: the tops of the two phone columns, where a slow
 * connection matters most. Everything else loads lazily. (If the browser ever
 * splits the columns differently, a column top simply loads lazily, as before.)
 */
export function loadingPlan(items: { image: { width: number; height: number } }[], lead: number) {
  const eager = new Set<number>();
  const urgent = new Set<number>();
  if (lead <= 0) return { eager, urgent };
  for (let i = 0; i < Math.min(lead, items.length); i++) eager.add(i);
  for (const columns of [2, 3, 4]) for (const start of columnStarts(items, columns)) eager.add(start);
  for (const start of columnStarts(items, 2)) urgent.add(start);
  return { eager, urgent };
}

/**
 * The photos as the gallery component needs them, prepared on the server.
 * Only the photos that load with the page keep their blurred preview: a lazy
 * photo loads before it scrolls into view, and its tile is tinted meanwhile,
 * so its preview would only add to the page's HTML (each one is sent twice,
 * in the markup and in the component's props).
 */
export function galleryProps(items: { image: ImageAsset; filter: string }[], lead: number): GalleryEntry[] {
  const { eager } = loadingPlan(items, lead);
  return items.map(({ image, filter }, i) => ({
    image: eager.has(i) ? image : { src: image.src, width: image.width, height: image.height, alt: image.alt },
    filter,
  }));
}
