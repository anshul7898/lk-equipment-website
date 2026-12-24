"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Elements that fade up the first time they scroll into view. */
const SELECTOR = ".reveal, .reveal-group > *, main h2:not(.sr-only, .no-reveal)";

/**
 * Scroll reveals, started by scrolling but run on a clock: an element below
 * the fold is marked `reveal-pending` (hidden), and the moment any part of it
 * enters the viewport it gets `reveal-in`, a short fade that always finishes.
 * So at rest every element on screen is fully opaque, however tall it is.
 *
 * Only elements this script has marked can be hidden: without JavaScript, with
 * reduced motion, without IntersectionObserver, for content already on screen
 * or above it, and for anything rendered after the scan, nothing is hidden.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.replace("reveal-pending", "reveal-in");
        observer.unobserve(entry.target);
      }
    });

    for (const el of document.querySelectorAll<HTMLElement>(SELECTOR)) {
      if (el.classList.contains("reveal-in") || el.classList.contains("reveal-pending")) continue;
      // A heading inside a revealing block moves with its block.
      if (el.matches("h2") && el.parentElement?.closest(".reveal, .reveal-group > *")) continue;
      // Only what is still below the fold waits for the visitor.
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      el.classList.add("reveal-pending");
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      // Anything still waiting is shown, so nothing stays hidden after the page changes.
      for (const el of document.querySelectorAll(".reveal-pending")) el.classList.remove("reveal-pending");
    };
  }, [pathname]);

  return null;
}
