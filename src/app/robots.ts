import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

/**
 * Everything public may be crawled, including /_next/ scripts, styles and
 * images, which search engines need to render the pages. The site has no admin
 * or account area to hide. Preview builds are kept out of search results with a
 * noindex meta tag instead (see `indexable` in src/lib/seo.ts): blocking them
 * here would stop crawlers from seeing that tag.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
