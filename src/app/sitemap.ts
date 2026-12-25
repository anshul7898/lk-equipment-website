import type { MetadataRoute } from "next";

import { categories, productHref, productImages, products, subcategoryCanonical, subcategoryHref } from "@/data/catalogue";
import { galleryItems } from "@/data/gallery";
import { videoThumbnails } from "@/data/images.generated";
import { videos } from "@/data/videos";
import { absoluteUrl } from "@/lib/site";

/** Update when the content changes. A fixed date keeps the sitemap stable between builds. */
const LAST_MODIFIED = "2026-12-25";

/**
 * Every indexable page, by its canonical URL. Subcategory pages that are
 * consolidated into another page (see subcategoryCanonical) are left out, as
 * are the 404 page and redirecting legacy addresses. Product photos are listed
 * as image entries so Google Images can find them.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, extra: Partial<MetadataRoute.Sitemap[number]> = {}) => ({
    url: absoluteUrl(path),
    lastModified: LAST_MODIFIED,
    ...extra,
  });

  const subcategoryPages = categories.flatMap((c) =>
    c.subcategories.filter((s) => subcategoryCanonical(c, s) === subcategoryHref(c.slug, s.slug)).map((s) => page(subcategoryHref(c.slug, s.slug), { priority: 0.8 })),
  );

  return [
    page("/", { priority: 1 }),
    page("/products", { priority: 0.9 }),
    ...categories.map((c) => page(`/products/${c.slug}`, { priority: 0.9 })),
    ...subcategoryPages,
    ...products.map((p) =>
      page(productHref(p), {
        priority: 0.8,
        images: productImages(p.slug).map((img) => absoluteUrl(img.src)),
      }),
    ),
    page("/request-a-quote", { priority: 0.8 }),
    page("/contact", { priority: 0.8 }),
    page("/about", { priority: 0.6 }),
    page("/manufacturing", { priority: 0.6 }),
    page("/quality", { priority: 0.5 }),
    page("/projects", { priority: 0.6, images: galleryItems.map((g) => absoluteUrl(g.image.src)) }),
    page("/videos", {
      priority: 0.5,
      videos: videos
        .filter((v) => videoThumbnails[v.id])
        .map((v) => ({
          title: v.title,
          description: v.description,
          thumbnail_loc: absoluteUrl(videoThumbnails[v.id].src),
          player_loc: `https://www.youtube.com/embed/${v.id}`,
          publication_date: v.uploadDate,
        })),
    }),
    page("/clients", { priority: 0.5 }),
    page("/privacy-policy", { priority: 0.2 }),
  ];
}
