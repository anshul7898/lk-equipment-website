import { categories, categoryHref, subcategoryHref } from "@/data/catalogue";

export type NavLink = { href: string; label: string };

export const productMenu = categories.map((c) => ({
  href: categoryHref(c.slug),
  label: c.name,
  lane: c.lane,
  links: c.subcategories.map((s) => ({ href: subcategoryHref(c.slug, s.slug), label: s.name })),
}));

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
