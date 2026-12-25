"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { ChevronIcon } from "./icons";
import { ProductCard, type ProductCardData } from "./product-card";

export type RailItem = ProductCardData & { category: string };

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A horizontal row of product cards: swipe on touch screens, scroll with a
 * trackpad, or use the arrow buttons. Range chips narrow the row. Nothing
 * moves on its own. Keyboard users can also Tab through the cards, and the
 * row scrolls to keep the focused card in view.
 */
export function ProductRail({ items, categories }: { items: RailItem[]; categories: { value: string; label: string }[] }) {
  const [filter, setFilter] = useState("all");
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });
  const trackRef = useRef<HTMLUListElement>(null);
  const trackId = useId();
  const visible = filter === "all" ? items : items.filter((i) => i.category === filter);
  const options = [{ value: "all", label: "All ranges" }, ...categories];

  // Enable or disable the arrow buttons as the row scrolls or resizes.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    // Scroll events fire every frame; the row re-renders only when an arrow actually changes state.
    const measure = () => {
      const atStart = el.scrollLeft <= 4;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      setEdges((prev) => (prev.atStart === atStart && prev.atEnd === atEnd ? prev : { atStart, atEnd }));
    };
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      resize.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [filter]);

  const page = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  const choose = (value: string) => {
    setFilter(value);
    trackRef.current?.scrollTo({ left: 0 });
  };

  const arrowClass =
    "inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-navy bg-white text-navy transition-[background-color,color,opacity,scale] hover:bg-navy hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-35";

  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Show featured products from" className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button key={o.value} type="button" aria-pressed={filter === o.value} onClick={() => choose(o.value)} className="chip">
              {o.label}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => page(-1)} disabled={edges.atStart} aria-controls={trackId} aria-label="Scroll to previous products" className={arrowClass}>
            <ChevronIcon direction="left" />
          </button>
          <button type="button" onClick={() => page(1)} disabled={edges.atEnd} aria-controls={trackId} aria-label="Scroll to more products" className={arrowClass}>
            <ChevronIcon />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {filter === "all" ? `${visible.length} featured products` : `${visible.length} featured products in ${options.find((o) => o.value === filter)?.label}`}
      </p>
      {/* The row bleeds to the edge of the page padding, so cards slide out of view instead of being cut at the text edge. */}
      <ul
        ref={trackRef}
        id={trackId}
        key={filter}
        aria-label="Featured products"
        className="rail -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-8 pt-2 md:-mx-8 md:scroll-px-8 md:px-8"
      >
        {visible.map((item) => (
          <li
            key={item.slug}
            className="fade-in w-[82%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
          >
            <ProductCard product={item} sizes="(min-width: 1280px) 300px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 82vw" />
          </li>
        ))}
        <li className="flex w-[60%] shrink-0 snap-start items-center sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] xl:w-[calc((100%-3.75rem)/4)]">
          <Link
            href={filter === "all" ? "/products" : `/products/${filter}`}
            className="group flex h-full min-h-48 w-full flex-col justify-end rounded-[var(--radius-card)] border-2 border-dashed border-mist p-6 font-wide text-xl font-extrabold leading-tight transition-colors hover:border-navy"
          >
            {filter === "all" ? "See the full range" : `All ${options.find((o) => o.value === filter)?.label.toLowerCase()}`}
            <span className="mt-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white">
              <ChevronIcon />
            </span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
