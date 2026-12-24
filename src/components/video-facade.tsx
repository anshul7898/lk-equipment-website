"use client";

import Image from "next/image";
import { useLayoutEffect, useState } from "react";

import type { ImageAsset } from "@/data/images.generated";

/**
 * Shows a locally stored thumbnail and loads the YouTube player only when the
 * visitor presses play, so pages stay fast and no YouTube cookies are set
 * before then.
 */
export function VideoFacade({
  id,
  title,
  thumbnail,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
}: {
  id: string;
  title: string;
  thumbnail?: ImageAsset;
  sizes?: string;
  /** Load the thumbnail early: only for a video at the top of the page. */
  preload?: boolean;
}) {
  const [playing, setPlaying] = useState(false);

  // Stop playback if the page is hidden and kept for back navigation.
  useLayoutEffect(() => () => setPlaying(false), []);

  return (
    <div className="card-zoom relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-navy shadow-[var(--shadow-card)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&cc_load_policy=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block w-full text-left" aria-label={`Play video: ${title}`}>
          {thumbnail ? <Image src={thumbnail.src} alt="" fill sizes={sizes} preload={preload} className="object-cover" /> : null}
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent transition-colors duration-500 group-hover:bg-abyss/20" />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-yellow text-navy shadow-[0_10px_30px_-8px_rgb(4_21_42/0.6)] ring-8 ring-yellow/25 transition-[scale,background-color,box-shadow] duration-300 ease-out-expo group-hover:scale-110 group-hover:bg-white group-hover:ring-white/30 group-focus-visible:scale-110 md:h-20 md:w-20"
          >
            <svg aria-hidden width="26" height="28" viewBox="0 0 26 28" fill="currentColor" className="ml-1 h-6 w-6 md:h-7 md:w-7">
              <path d="M24.5 12.3c1.3.8 1.3 2.6 0 3.4L3 27.6C1.7 28.4 0 27.4 0 25.9V2.1C0 .6 1.7-.4 3 .4z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
