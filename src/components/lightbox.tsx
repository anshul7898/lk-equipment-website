"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";

import type { ImageAsset } from "@/data/images.generated";

type Props = {
  images: ImageAsset[];
  /** Index of the photo to show, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
  label?: string;
};

/** Full-screen photo viewer built on the native <dialog> element. */
export function Lightbox({ images, index, onChange, label = "Photo viewer" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const count = images.length;
  const current = index !== null ? images[index] : undefined;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  // Close if the page is hidden and kept for back navigation.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);

  const step = (delta: number) => {
    if (index === null || count === 0) return;
    onChange((index + delta + count) % count);
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className="lightbox m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0 text-white"
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {current ? (
        <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
            <p className="tabular text-foam" aria-live="polite">
              Photo {index! + 1} of {count}
            </p>
            <button type="button" autoFocus onClick={() => ref.current?.close()} className="btn btn-outline-light min-h-11">
              Close
            </button>
          </div>
          <figure className="relative mx-3 flex-1 md:mx-16">
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
          </figure>
          <p aria-hidden className="mx-auto max-w-3xl px-4 pt-3 text-center text-foam">
            {current.alt}
          </p>
          {count > 1 ? (
            <div className="flex justify-center gap-3 px-4 py-4">
              <button type="button" onClick={() => step(-1)} className="btn btn-outline-light min-h-11">
                Previous photo
              </button>
              <button type="button" onClick={() => step(1)} className="btn btn-outline-light min-h-11">
                Next photo
              </button>
            </div>
          ) : (
            <div className="h-6" />
          )}
        </div>
      ) : null}
    </dialog>
  );
}
