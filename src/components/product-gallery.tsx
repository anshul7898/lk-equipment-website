"use client";

import Image from "next/image";
import { useState } from "react";

import type { ImageAsset } from "@/data/images.generated";

import { Lightbox } from "./lightbox";

export function ProductGallery({ images, productName }: { images: ImageAsset[]; productName: string }) {
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const main = images[active];
  if (!main) return null;

  return (
    <div>
      <button
        type="button"
        onClick={() => setViewer(active)}
        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-media)] bg-spray"
        aria-label={`Enlarge photo ${active + 1} of ${images.length}: ${main.alt}`}
      >
        <Image
          key={main.src}
          src={main.src}
          alt={main.alt}
          fill
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-contain"
          placeholder="blur"
          blurDataURL={main.blurDataURL}
          preload={active === 0}
        />
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-navy/85 px-3.5 py-1.5 text-sm font-semibold text-white group-hover:bg-navy">
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
          Enlarge
        </span>
      </button>
      {images.length > 1 ? (
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5" aria-label={`Photos of ${productName}`}>
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                aria-label={`Show photo ${i + 1}: ${img.alt}`}
                className="relative block aspect-[4/3] w-full overflow-hidden rounded-[10px] border-2 border-transparent bg-spray aria-pressed:border-navy"
              >
                <Image src={img.src} alt="" fill sizes="120px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <Lightbox images={images} index={viewer} onChange={setViewer} label={`Photos of ${productName}`} />
    </div>
  );
}
