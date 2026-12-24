"use client";

import { useEffect, useRef, useState } from "react";

const format = new Intl.NumberFormat("en-IN");

/**
 * A number that counts up from zero the first time it scrolls into view.
 * The page is rendered with the final value, which is what screen readers,
 * search engines and visitors without JavaScript get. It only counts when it
 * starts below the fold and motion is allowed. The box is sized for the final
 * value, so the counting never moves the text around it.
 */
export function CountUp({ value, className = "" }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    let frame = requestAnimationFrame(() => setShown(0));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1400);
          setShown(p < 1 ? Math.round(value * (1 - Math.pow(1 - p, 4))) : null);
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  const final = format.format(value);
  return (
    <span ref={ref} className={`tabular inline-block ${className}`} style={{ minWidth: `${final.length}ch` }}>
      <span aria-hidden>{shown === null ? final : format.format(shown)}</span>
      <span className="sr-only">{final}</span>
    </span>
  );
}
