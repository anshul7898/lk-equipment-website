/** The "LK" monogram, redrawn as vector from the company's logo file. */
export function Monogram({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="10 89.5 724.5 441" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g fill="#00AEEF">
        <polygon points="406,90 545,90 352,305 213,305" />
        <polygon points="197.5,321.5 336.5,321.5 234.5,435.5 424,435.5 331.5,530.5 10,530.5" />
        <polygon points="596,89.5 734.5,89.5 536.5,310 734.5,530.5 595,530.5 397.5,311" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex items-center gap-2.5">
      <Monogram className="h-8 w-auto shrink-0 md:h-9 lg:h-8 xl:h-9" />
      <span
        className={`font-display text-[1.15rem] font-extrabold leading-none tracking-[-0.02em] max-[359px]:text-[1rem] md:text-xl lg:text-[1.2rem] xl:text-xl ${tone === "light" ? "text-white" : "text-navy"}`}
      >
        L. K. Equipment
      </span>
    </span>
  );
}
