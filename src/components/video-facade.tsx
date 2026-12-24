"use client";

import Image from "next/image";
import { useLayoutEffect, useState } from "react";

import type { ImageAsset } from "@/data/images.generated";

/**
 * Shows a locally stored thumbnail and loads the YouTube player only when the
 * visitor presses play, so pages stay fast and no YouTube cookies are set
 * before then.
 */
export function VideoFacade({ id, title, thumbnail, sizes = "(min-width: 1024px) 50vw, 100vw" }: { id: string; title: string; thumbnail?: ImageAsset; sizes?: string }) {
  const [playing, setPlaying] = useState(false);

  // Stop playback if the page is hidden and kept for back navigation.
  useLayoutEffect(() => () => setPlaying(false), []);

  return (
    <div className="relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-navy">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block w-full text-left" aria-label={`Play video: ${title}`}>
          {thumbnail ? <Image src={thumbnail.src} alt="" fill sizes={sizes} className="object-cover" /> : null}
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
          <span aria-hidden className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-yellow text-navy group-hover:bg-white md:h-20 md:w-20">
            <svg width="26" height="28" viewBox="0 0 26 28" fill="currentColor">
              <path d="M24.5 12.3c1.3.8 1.3 2.6 0 3.4L3 27.6C1.7 28.4 0 27.4 0 25.9V2.1C0 .6 1.7-.4 3 .4z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
