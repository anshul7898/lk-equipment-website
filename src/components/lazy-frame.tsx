"use client";

import { useEffect, useRef, useState, type HTMLAttributeReferrerPolicy } from "react";

/**
 * An iframe that is only created once its box comes within 200 px of the
 * viewport. The browser's own loading="lazy" starts loading frames
 * well over a thousand pixels early, so a map at the foot of the page still
 * pulled in Google Maps (over half a megabyte of scripts) on every visit.
 * The box (sized by className) is there from the start, so nothing moves when
 * the frame arrives; visitors without JavaScript get the frame straight away.
 */
export function LazyFrame({
  src,
  title,
  className = "",
  tabIndex,
  referrerPolicy,
}: {
  src: string;
  title: string;
  /** Size and display of the box the frame fills. */
  className?: string;
  tabIndex?: number;
  referrerPolicy?: HTMLAttributeReferrerPolicy;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    // Browsers without IntersectionObserver show the frame right after the page has loaded.
    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setNear(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setNear(true);
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const frame = <iframe title={title} src={src} tabIndex={tabIndex} referrerPolicy={referrerPolicy} className="absolute inset-0 h-full w-full" />;

  return (
    <div ref={boxRef} className={`relative ${className}`}>
      {near ? frame : <noscript>{frame}</noscript>}
    </div>
  );
}
