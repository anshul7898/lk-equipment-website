"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";

import type { ImageAsset } from "@/data/images.generated";

import { ArrowIcon } from "./icons";

type Props = {
  /** The viewer shows no blurred preview, so photos may come without one. */
  images: Omit<ImageAsset, "blurDataURL">[];
  /** Index of the photo to show, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
  label?: string;
};

/** Full-screen photo viewer built on the native <dialog> element. */
export function Lightbox({ images, index, onChange, label = "Photo viewer" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const count = images.length;
  // Keep showing the last photo while the viewer fades out after closing.
  const [shownIndex, setShownIndex] = useState(index);
  if (index !== null && index !== shownIndex) setShownIndex(index);
  const shown = index ?? shownIndex;
  const current = shown !== null ? images[shown] : undefined;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  // Escape closes the viewer wherever focus is. The native dialog only does this
  // while focus is inside it, which is not guaranteed after clicking around.
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      ref.current?.close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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

  // Swipe left or right on the photo to move through the set (touch screens).
  // The Previous and Next buttons do the same for everyone else.
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") swipeStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: ReactPointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - start.y)) step(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className="lightbox h-viewport m-0 max-h-none w-full max-w-none bg-[#041221eb] p-0 text-white"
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
              Photo {shown! + 1} of {count}
            </p>
            <button type="button" autoFocus onClick={() => ref.current?.close()} className="btn btn-outline-light min-h-11">
              <svg aria-hidden viewBox="0 0 14 14" className="h-3.5 w-3.5">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Close
            </button>
          </div>
          <figure
            className="relative mx-3 flex-1 touch-pan-y md:mx-16"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (swipeStart.current = null)}
          >
            <Image key={current.src} src={current.src} alt={current.alt} fill sizes="100vw" className="photo-in object-contain" />
          </figure>
          <p aria-hidden className="mx-auto max-w-3xl px-4 pt-3 text-center text-foam">
            {current.alt}
          </p>
          {count > 1 ? (
            <div className="flex justify-center gap-3 px-4 py-4">
              <button type="button" onClick={() => step(-1)} className="btn btn-outline-light min-h-11 gap-2">
                <ArrowIcon direction="left" />
                Previous photo
              </button>
              <button type="button" onClick={() => step(1)} className="btn btn-outline-light min-h-11 gap-2">
                Next photo
                <ArrowIcon />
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
