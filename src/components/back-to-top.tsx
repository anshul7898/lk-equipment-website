"use client";

import { useEffect, useState } from "react";

import { ArrowUpIcon } from "./icons";

/**
 * Floating "Back to top" button, shown once the visitor is well down the page.
 * It is removed (not just hidden) while out of use, so it never takes a Tab
 * stop it cannot honour. On phones it sits above the quick-contact bar; with
 * the WhatsApp button on wide screens it sits above that.
 */
export function BackToTop({ aboveWhatsApp = false }: { aboveWhatsApp?: boolean }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setShow(window.scrollY > window.innerHeight * 1.5));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
    };
  }, []);

  if (!show) return null;

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // Keyboard focus goes back to the top of the page with the view.
    document.querySelector<HTMLElement>("header a[href='/'], header a[aria-label$='home']")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      className={`float-in fixed right-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-white shadow-[var(--shadow-lift)] transition-[background-color,translate,scale] hover:-translate-y-0.5 hover:bg-navy-deep active:scale-95 bottom-[calc(4rem+1rem)] md:right-6 [@media(max-height:30rem)]:bottom-4 ${
        aboveWhatsApp ? "md:bottom-24" : "md:bottom-6"
      }`}
    >
      <ArrowUpIcon />
      <span className="sr-only">Back to top</span>
    </button>
  );
}
