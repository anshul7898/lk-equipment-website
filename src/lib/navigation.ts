import { categories, categoryHref, subcategoryHref } from "@/data/catalogue";
import { imageSets } from "@/data/images.generated";

export type NavLink = { href: string; label: string };

/** The photo that stands for each range in menus and on range cards. */
export const categoryCovers: Record<string, string> = {
  "water-park-equipment": "multilane-racer-slide",
  "playground-equipment": "frp-multiplay-station",
  "outdoor-gym-equipment": "park-gym-setup",
  "park-furniture": "cast-iron-bench",
};

export const productMenu = categories.map((c) => {
  const image = imageSets[categoryCovers[c.slug]]?.[0];
  return {
    href: categoryHref(c.slug),
    label: c.name,
    lane: c.lane,
    image: image ? { src: image.src, blurDataURL: image.blurDataURL } : undefined,
    links: c.subcategories.map((s) => ({ href: subcategoryHref(c.slug, s.slug), label: s.name })),
  };
});

export const companyLinks: NavLink[] = [
  { href: "/about", label: "About us" },
  { href: "/quality", label: "Quality" },
  { href: "/clients", label: "Clients and industries" },
  { href: "/videos", label: "Videos" },
];

export const primaryLinks: NavLink[] = [
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/projects", label: "Projects" },
];
