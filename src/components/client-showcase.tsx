import Image from "next/image";
import type { ReactNode } from "react";

import type { ClientKind, ShowcaseClient } from "@/data/clients";

/**
 * Customer cards: the logo in its own colours, contain-fitted in a fixed box
 * so every card is the same size, with the name always visible beneath it.
 * A card without an approved logo shows a neutral sector icon instead; no
 * logo is ever redrawn or recoloured. Cards carry no links, so they take no
 * focus stop.
 *
 * Each card announces the name once: the logo's alt text is the name and the
 * caption under it is hidden from screen readers; a card without a logo has
 * a decorative icon and a readable caption.
 */
export function ClientCards({ clients }: { clients: ShowcaseClient[] }) {
  return clients.map((c) => (
    <li key={c.name} className="client-card">
      <div className="client-card-mark">
        {c.logo ? (
          <Image src={c.logo.src} alt={c.name} {...fit(c.logo)} className="h-full w-full object-contain" />
        ) : (
          <SectorIcon kind={c.kind} />
        )}
      </div>
      <p className="client-card-name" aria-hidden={c.logo ? true : undefined}>
        {c.name}
      </p>
    </li>
  ));
}

/**
 * The logo's size inside the logo box (about 176 x 56 CSS pixels), keeping its
 * proportions. Giving the image its display size, with no sizes attribute,
 * makes its srcset a short 1x and 2x pair instead of every configured width.
 */
const BOX = { width: 176, height: 56 };
function fit({ width, height }: { width: number; height: number }) {
  const scale = Math.min(BOX.width / width, BOX.height / height);
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Neutral line icon for the sector of a customer whose logo is not on file. */
function SectorIcon({ kind }: { kind: ClientKind }) {
  return (
    <svg aria-hidden width="40" height="40" viewBox="0 0 24 24" {...line} className="h-10 w-10 text-[#768da0]">
      {icons[kind]}
    </svg>
  );
}

const icons: Record<ClientKind, ReactNode> = {
  // Factory with a chimney
  industry: <path d="M3 21V10l5 3V10l5 3V7l3 2V3h3v18H3Zm4-4h2m3 0h2" />,
  // Bank: pediment and columns
  bank: <path d="M3 9.5 12 4l9 5.5M4.5 10h15M6 10v8m4-8v8m4-8v8m4-8v8M3.5 20.5h17" />,
  // School building with a flag
  education: <path d="M4 21V11l8-5 8 5v10M9 21v-5h6v5M12 6V2.5l3 1.25L12 5M3 21h18" />,
  // Public building with a dome
  government: <path d="M8 10a4 4 0 0 1 8 0M5 10h14M6.5 10v8m3.5-8v8m4-8v8m3.5-8v8M4 20.5h16M12 6V4" />,
  // Shield
  defence: <path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" />,
  // Waves under a slide curve
  leisure: <path d="M5 4v5c0 3 2.5 5 6 5h8M3 18c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1" />,
};
