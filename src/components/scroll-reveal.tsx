"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Elements that fade up the first time they scroll into view. */
const SELECTOR = ".reveal, .reveal-group > *, main h2:not(.sr-only, .no-reveal)";

const FADE_UP: Keyframe[] = [
  { opacity: 0, transform: "translateY(1.5rem)" },
  { opacity: 1, transform: "none" },
];

/**
 * Scroll reveals, started by scrolling but run on a clock. Each element still
 * below the fold gets a paused fade (holding it hidden); the moment any part of
 * it enters the viewport the fade plays, and it always runs to the end. So at
 * rest every element on screen is fully opaque, however tall it is.
 *
 * The Web Animations API is used instead of classes so that no attribute of
 * React-rendered elements changes (parts of the page may still be hydrating).
 * Nothing is hidden without JavaScript, with reduced motion, for content on
 * screen or above it when the page opens, or for anything rendered later.
 * Focus inside a waiting element, or printing, shows it at once.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = new Map<Element, Animation>();

    const show = (el: Element, immediately = false) => {
      const fade = waiting.get(el);
      if (!fade) return;
      waiting.delete(el);
      observer.unobserve(el);
      if (immediately) fade.finish();
      else fade.play();
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) show(entry.target);
    });

    for (const el of document.querySelectorAll<HTMLElement>(SELECTOR)) {
      // A heading inside a revealing block moves with its block.
      if (el.matches("h2") && el.parentElement?.closest(".reveal, .reveal-group > *")) continue;
      // Only what is still below the fold waits for the visitor.
      if (el.getBoundingClientRect().top < window.innerHeight) continue;
      // Items in the same row of a group arrive one after another.
      const parent = el.parentElement;
      const step = parent?.classList.contains("reveal-group") ? Array.prototype.indexOf.call(parent.children, el) % 4 : 0;
      const fade = el.animate(FADE_UP, { duration: 700, delay: step * 70, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" });
      fade.pause();
      waiting.set(el, fade);
      observer.observe(el);
    }

    const onFocus = (event: FocusEvent) => {
      for (const el of [...waiting.keys()]) if (el.contains(event.target as Node)) show(el, true);
    };
    const showAll = () => {
      for (const el of [...waiting.keys()]) show(el, true);
    };
    document.addEventListener("focusin", onFocus);
    window.addEventListener("beforeprint", showAll);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("beforeprint", showAll);
      for (const fade of waiting.values()) fade.cancel();
      waiting.clear();
    };
  }, [pathname]);

  return null;
}
