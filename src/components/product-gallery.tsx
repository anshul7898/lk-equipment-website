"use client";

import Image from "next/image";
import { useRef, useState, ViewTransition, type PointerEvent as ReactPointerEvent } from "react";

import type { ImageAsset } from "@/data/images.generated";

import { ChevronIcon, ExpandIcon } from "./icons";
import { Lightbox } from "./lightbox";
import { productPhotoTransitionName } from "./product-card";

export function ProductGallery({ images, productName, slug }: { images: ImageAsset[]; productName: string; slug: string }) {
  const [active, setActive] = useState(0);
  // The first photo appears without the fade-in, so it can paint as soon as it loads (it is usually the page's largest element).
  const [browsed, setBrowsed] = useState(false);
  const [viewer, setViewer] = useState<number | null>(null);
  const count = images.length;
  const main = images[active];

  // Swipe left or right on the photo (touch screens). A swipe must not also
  // open the photo viewer, so the click that follows it is ignored.
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  if (!main) return null;

  const show = (i: number) => {
    setBrowsed(true);
    setActive(i);
  };
  const go = (delta: number) => show((active + delta + count) % count);

  const onPointerDown = (e: ReactPointerEvent) => {
    swiped.current = false;
    if (e.pointerType !== "mouse") swipeStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: ReactPointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start || count < 2) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - start.y)) {
      swiped.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div>
      <div className="relative" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipeStart.current = null)}>
        <ViewTransition name={productPhotoTransitionName(slug)} share="morph" default="none">
          <button
            type="button"
            onClick={() => {
              if (swiped.current) {
                swiped.current = false;
                return;
              }
              setViewer(active);
            }}
            className="group relative block aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-[var(--radius-media)] bg-spray"
            aria-label={`Enlarge photo ${active + 1} of ${count}: ${main.alt}`}
          >
            {/* The photo's own colours, blurred, fill the space around photos that are not 4:3. */}
            <span
              key={`bg-${main.src}`}
              aria-hidden
              className="fade-in absolute inset-0 scale-125 bg-cover bg-center opacity-60 blur-2xl"
              style={{ backgroundImage: `url("${main.blurDataURL}")` }}
            />
            <Image
              key={main.src}
              src={main.src}
              alt={main.alt}
              fill
              sizes="(min-width: 1024px) 56vw, 100vw"
              className={`${browsed ? "photo-in " : ""}object-contain transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.02]`}
              // No blur placeholder here: the blurred backdrop above already fills the frame, and Next's placeholder (a
              // full-frame background, larger than the contained photo) would itself become the LCP element after hydration.
              preload={active === 0}
              fetchPriority={active === 0 ? "high" : undefined}
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-navy px-3.5 py-1.5 text-sm font-semibold text-white shadow-[var(--shadow-card)] transition-colors group-hover:bg-navy-deep">
              <ExpandIcon />
              Enlarge
            </span>
          </button>
        </ViewTransition>
        {count > 1 ? (
          <>
            <p aria-hidden className="tabular pointer-events-none absolute left-4 top-4 rounded-full bg-navy/85 px-3 py-1 text-sm font-semibold text-white">
              {active + 1} / {count}
            </p>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-[var(--shadow-card)] transition-[scale,background-color] hover:bg-white active:scale-95"
            >
              <ChevronIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-navy shadow-[var(--shadow-card)] transition-[scale,background-color] hover:bg-white active:scale-95"
            >
              <ChevronIcon />
            </button>
          </>
        ) : null}
      </div>
      <p className="sr-only" aria-live="polite">
        {count > 1 ? `Photo ${active + 1} of ${count}: ${main.alt}` : ""}
      </p>
      {count > 1 ? (
        <ul className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5" aria-label={`Photos of ${productName}`}>
          {images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => show(i)}
                aria-pressed={i === active}
                aria-label={`Show photo ${i + 1}: ${img.alt}`}
                className="card-zoom relative block aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-spray opacity-75 outline-offset-2 transition-[opacity,box-shadow] duration-300 hover:opacity-100 aria-pressed:opacity-100 aria-pressed:shadow-[0_0_0_3px_var(--color-navy)]"
              >
                <Image src={img.src} alt="" fill sizes="(min-width: 1024px) 12vw, (min-width: 640px) 20vw, 25vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <Lightbox images={images} index={viewer} onChange={setViewer} label={`Photos of ${productName}`} />
    </div>
  );
}
