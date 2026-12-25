"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * A slowly scrolling row of customer cards. The animation is CSS only (a
 * transform, see .client-marquee in globals.css); this component adds the
 * visible pause button that WCAG 2.2.2 asks for, since hover alone does not
 * help keyboard or touch users. It also pauses while the pointer is on the
 * row. With reduced motion the row becomes a static wrapped grid and the
 * button is hidden.
 *
 * The loop needs a second copy of the cards. It is cloned in the browser, so
 * the page's HTML carries the cards once, and it is hidden from screen readers
 * and inert. The row only starts moving once the copy is there; until then
 * (and without JavaScript) it stands still, at the same height.
 *
 * The logos are lazy-loaded, but the browser only counts what is inside the
 * row's clipped window, so a logo would load just as it slid in. When the row
 * comes near the viewport, all of its logos are switched to load at once.
 */
export function ClientMarquee({ count, children }: { count: number; children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const cards = useRef<HTMLUListElement>(null);
  const copy = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // React renders the copy list empty and never touches its children.
    if (!root.current || !cards.current || !copy.current || copy.current.hasChildNodes()) return;
    const clone = cards.current.cloneNode(true) as HTMLUListElement;
    clone.querySelectorAll("img").forEach((img) => (img.alt = ""));
    copy.current.replaceChildren(...clone.childNodes);
    root.current.dataset.looping = "";
  }, []);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const loadAll = () => el.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => (img.loading = "eager"));
    if (typeof IntersectionObserver === "undefined") return loadAll();
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        loadAll();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="client-marquee" data-paused={paused || undefined} style={{ "--client-count": count } as CSSProperties}>
      <div ref={viewport} className="client-marquee-viewport">
        <div className="client-marquee-track">
          <ul ref={cards} className="client-set">
            {children}
          </ul>
          <ul ref={copy} className="client-set client-set-copy" aria-hidden inert />
        </div>
      </div>
      <button
        type="button"
        className="client-marquee-toggle mt-6 min-h-11 items-center gap-2 rounded-full border border-[#768da0] px-4 py-2 text-sm font-semibold transition-colors hover:border-navy hover:bg-spray aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor">
          {paused ? <path d="M4 2.5v11l9-5.5-9-5.5Z" /> : <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" />}
        </svg>
        Pause moving logos
      </button>
    </div>
  );
}
