import { NextResponse, type NextRequest } from "next/server";

import { categories, products } from "@/data/catalogue";

/**
 * Product URLs that are not in the catalogue get a real 404 status.
 *
 * With Cache Components, pages are sent as a prerendered shell followed by a
 * stream, so a notFound() inside a product page can only show the not-found
 * page with a 200 status. Checking the path here, before rendering starts,
 * lets search engines see a proper 404 for mistyped or removed products.
 */
const knownPaths = new Set<string>(["/products"]);
for (const c of categories) {
  knownPaths.add(`/products/${c.slug}`);
  for (const s of c.subcategories) knownPaths.add(`/products/${c.slug}/${s.slug}`);
}
for (const p of products) knownPaths.add(`/products/${p.category}/${p.sub}/${p.slug}`);

export function proxy(request: NextRequest) {
  if (knownPaths.has(request.nextUrl.pathname)) return NextResponse.next();
  // No route matches this path, so Next.js answers with the not-found page and a 404 status.
  return NextResponse.rewrite(new URL("/_unknown-product", request.url));
}

export const config = {
  matcher: "/products/:path+",
};
