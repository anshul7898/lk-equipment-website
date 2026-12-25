"use client";

import Image from "next/image";
import { useState } from "react";

import type { ImageAsset } from "@/data/images.generated";

import { ExpandIcon } from "./icons";
import { Lightbox } from "./lightbox";

type Item = { image: ImageAsset; filter: string };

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
function columnStarts(items: Item[], columns: number): number[] {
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
function loadingPlan(items: Item[], lead: number) {
  const eager = new Set<number>();
  const urgent = new Set<number>();
  if (lead <= 0) return { eager, urgent };
  for (let i = 0; i < Math.min(lead, items.length); i++) eager.add(i);
  for (const columns of [2, 3, 4]) for (const start of columnStarts(items, columns)) eager.add(start);
  for (const start of columnStarts(items, 2)) urgent.add(start);
  return { eager, urgent };
}

/**
 * Photo gallery as a masonry of columns: every photo keeps its own shape,
 * so landscape and portrait shots sit together without cropping. Filtering
 * fades the returning photos in; selecting a photo opens the lightbox.
 */
export function GalleryGrid({
  items,
  filters = [],
  label = "Project photos",
  eager = 0,
}: {
  items: Item[];
  /** When the gallery opens the page: how many leading photos load straight away (the tops of the other columns load with them). */
  eager?: number;
  /** Filter buttons; none are shown when empty. */
  filters?: { value: string; label: string }[];
  /** Accessible name of the photo viewer. */
  label?: string;
}) {
  const [filter, setFilter] = useState("all");
  const [viewer, setViewer] = useState<number | null>(null);
  const visible = filter === "all" ? items : items.filter((i) => i.filter === filter);
  const options = [{ value: "all", label: "All photos" }, ...filters];
  // Only the gallery as the page opens it: after a filter, the visitor is already waiting on that choice.
  const plan = loadingPlan(visible, filter === "all" ? eager : 0);

  return (
    <div>
      {filters.length > 0 ? (
        <div role="group" aria-label="Show photos of" className="mb-8 flex flex-wrap gap-2">
          {options.map((o) => {
            const count = o.value === "all" ? items.length : items.filter((i) => i.filter === o.value).length;
            return (
              <button key={o.value} type="button" aria-pressed={filter === o.value} onClick={() => setFilter(o.value)} className="chip">
                {o.label} <span className="tabular font-normal">({count})</span>
              </button>
            );
          })}
        </div>
      ) : null}
      {filters.length > 0 ? (
        <p className="sr-only" aria-live="polite">
          {filter === "all" ? `Showing all ${items.length} photos` : `Showing ${visible.length} photos: ${options.find((o) => o.value === filter)?.label}`}
        </p>
      ) : null}
      <ul className="columns-2 gap-3 md:columns-3 md:gap-4 xl:columns-4">
        {visible.map((item, i) => (
          <li key={`${item.image.src}-${item.filter}`} className="fade-in mb-3 break-inside-avoid md:mb-4">
            <button
              type="button"
              onClick={() => setViewer(i)}
              aria-label={`Enlarge: ${item.image.alt}`}
              className="card-zoom group relative block w-full overflow-hidden rounded-[var(--radius-card)] bg-spray shadow-[var(--shadow-card)]"
            >
              <Image
                src={item.image.src}
                alt=""
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                loading={plan.eager.has(i) ? "eager" : "lazy"}
                fetchPriority={plan.urgent.has(i) ? "high" : undefined}
                className="block h-auto w-full"
                placeholder="blur"
                blurDataURL={item.image.blurDataURL}
              />
              {/* Caption and enlarge mark: shown on hover or keyboard focus, on a solid backing. */}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 flex translate-y-full items-end justify-between gap-3 bg-abyss/90 p-3 text-left text-sm font-semibold leading-snug text-white opacity-0 transition-[translate,opacity] duration-300 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                <span className="line-clamp-2">{item.image.alt}</span>
                <ExpandIcon className="mb-0.5 h-4 w-4 shrink-0" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={visible.map((v) => v.image)} index={viewer} onChange={setViewer} label={label} />
    </div>
  );
}
