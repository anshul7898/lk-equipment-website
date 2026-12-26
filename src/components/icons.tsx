/**
 * Line icons shared across the site. All are decorative (aria-hidden): the
 * control they sit in carries the accessible name.
 */

type IconProps = { className?: string };

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/**
 * Arrow for links and buttons that lead somewhere. Inside a .btn or .group it
 * moves a little toward its direction on hover and focus (see .btn-icon).
 */
export function ArrowIcon({ direction = "right", className = "h-5 w-5" }: IconProps & { direction?: "left" | "right" }) {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" {...line} className={`btn-icon ${direction === "left" ? "btn-icon-back" : ""} ${className}`}>
      {direction === "left" ? <path d="M20 12H4m6-6-6 6 6 6" /> : <path d="M4 12h16m-6-6 6 6-6 6" />}
    </svg>
  );
}

/** Chevron for carousel and photo controls. */
export function ChevronIcon({ direction = "right", className = "h-5 w-5" }: IconProps & { direction?: "left" | "right" }) {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" {...line} strokeWidth={2.5} className={className}>
      {direction === "left" ? <path d="m15 5-7 7 7 7" /> : <path d="m9 5 7 7-7 7" />}
    </svg>
  );
}

/** Two arrows pointing to opposite corners: open a photo full screen. */
export function ExpandIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" {...line} className={className}>
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

export function ArrowUpIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" {...line} className={className}>
      <path d="M12 20V4m-6 6 6-6 6 6" />
    </svg>
  );
}

export function YouTubeIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3-5.8 3z" />
    </svg>
  );
}

export function MapPinIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" {...line} className={className}>
      <path d="M12 21s-7-6.2-7-11.500a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.500" r="2.500" />
    </svg>
  );
}
