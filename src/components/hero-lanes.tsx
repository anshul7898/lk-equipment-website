/**
 * Four slide lanes in the category colours, drawn once when the home page
 * loads. They run from the top right corner, behind the hero photo, to the
 * bottom edge, and stay clear of the headline and text. Decorative only.
 */
export function HeroLanes({ className = "" }: { className?: string }) {
  const lanes = ["#00AEEF", "#FFC21A", "#EF4B3F", "#2EAA5B"];
  return (
    <svg className={`hero-lanes ${className}`} viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden>
      {lanes.map((color, i) => {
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
