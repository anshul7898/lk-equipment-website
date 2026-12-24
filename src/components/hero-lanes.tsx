const LANE_COLOURS = ["#00AEEF", "#FFC21A", "#EF4B3F", "#2EAA5B"];

/**
 * Four slide lanes in the category colours, sweeping down from the top right
 * like a multilane racer slide. They draw themselves as their band scrolls
 * into view (see .lane-paths in globals.css). Decorative only.
 */
export function LanePaths({ className = "" }: { className?: string }) {
  return (
    <svg className={`lane-paths ${className}`} viewBox="780 -40 760 760" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden>
      {LANE_COLOURS.map((color, i) => {
        const x = i * 26;
        const y = i * 20;
        return (
          <path
            key={color}
            pathLength={1}
            d={`M${1520 + x} ${-30 + y} C ${1260 + x} ${90 + y}, ${1040 + x} ${230 + y}, ${960 + x} ${400 + y} S ${850 + x} ${690 + y}, ${830 + x} ${790 + y}`}
            stroke={color}
            strokeWidth={20}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

/**
 * The four lane colours as a flat stripe: the site's signature edge (under
 * the home page hero, along the top of the footer). "draw" grows it once on
 * page load; "scroll" grows it as it scrolls into view.
 */
export function LaneStripe({ className = "", animate }: { className?: string; animate?: "draw" | "scroll" }) {
  const motion = animate === "draw" ? "lane-stripe-draw" : animate === "scroll" ? "lane-stripe-scroll" : "";
  return (
    // A span (displayed as flex by .lane-stripe), so it can sit inside text elements too.
    <span aria-hidden className={`lane-stripe ${motion} ${className}`}>
      <span className="bg-cyan" />
      <span className="bg-yellow" />
      <span className="bg-red" />
      <span className="bg-green" />
    </span>
  );
}
