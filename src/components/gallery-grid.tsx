"use client";

import Image from "next/image";
import { useState } from "react";

import type { ImageAsset } from "@/data/images.generated";

import { Lightbox } from "./lightbox";

type Item = { image: ImageAsset; filter: string };

export function GalleryGrid({
  items,
  filters = [],
  label = "Project photos",
}: {
  items: Item[];
  /** Filter buttons; none are shown when empty. */
  filters?: { value: string; label: string }[];
  /** Accessible name of the photo viewer. */
  label?: string;
}) {
  const [filter, setFilter] = useState("all");
  const [viewer, setViewer] = useState<number | null>(null);
  const visible = filter === "all" ? items : items.filter((i) => i.filter === filter);
  const options = [{ value: "all", label: "All photos" }, ...filters];

  return (
    <div>
      {filters.length > 0 ? (
        <div role="group" aria-label="Show photos of" className="mb-8 flex flex-wrap gap-2">
          {options.map((o) => {
            const count = o.value === "all" ? items.length : items.filter((i) => i.filter === o.value).length;
            return (
              <button
                key={o.value}
                type="button"
                aria-pressed={filter === o.value}
                onClick={() => setFilter(o.value)}
                className="rounded-full border-2 border-navy px-4 py-2 font-semibold hover:bg-spray aria-pressed:bg-navy aria-pressed:text-white"
              >
                {o.label} <span className="tabular font-normal">({count})</span>
              </button>
            );
          })}
        </div>
      ) : null}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
        {visible.map((item, i) => (
          <li key={`${item.image.src}-${item.filter}`}>
            <button
              type="button"
              onClick={() => setViewer(i)}
              aria-label={`Enlarge: ${item.image.alt}`}
              className="relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)] bg-spray"
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw"
                className="object-cover"
                placeholder="blur"
                blurDataURL={item.image.blurDataURL}
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={visible.map((v) => v.image)} index={viewer} onChange={setViewer} label={label} />
    </div>
  );
}
