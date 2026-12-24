import type { Metadata } from "next";

import type { Category, Faq, Product, Subcategory } from "@/data/catalogue";
import type { ImageAsset } from "@/data/images.generated";

import { absoluteUrl, site } from "./site";

export const DEFAULT_OG_IMAGE = { url: "/og/lk-equipment.jpg", width: 1200, height: 630, alt: "L. K. Equipment, water park and playground equipment manufacturer in Nagpur" };

/**
 * Whether search engines may index this build. Off for the GitHub Pages preview
 * (GITHUB_PAGES=true), for Vercel preview deployments, and whenever
 * SITE_NOINDEX=true, so a copy of the site on another address never competes
 * with www.lkequipment.in in search results.
 */
export const indexable = process.env.SITE_NOINDEX !== "true" && process.env.GITHUB_PAGES !== "true" && process.env.VERCEL_ENV !== "preview";

/** Robots directives for the whole site. Large image previews help product photos in Google Images and Discover. */
export const robotsMetadata: Metadata["robots"] = indexable
  ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
  : { index: false, follow: true };

/** Search engine ownership tokens (Search Console, Bing Webmaster Tools). Empty values are left out. */
export function verificationMetadata(): Metadata["verification"] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
  if (!google && !bing) return undefined;
  return { ...(google ? { google } : {}), ...(bing ? { other: { "msvalidate.01": bing } } : {}) };
}

type PageMeta = {
  title: string;
  description: string;
  /** The canonical path of the page. */
  path: string;
  image?: ImageAsset;
  /** Use the title as given, without the " | L. K. Equipment" suffix. */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, image, absoluteTitle }: PageMeta): Metadata {
  const ogImage = image ? { url: image.src, width: image.width, height: image.height, alt: image.alt } : DEFAULT_OG_IMAGE;
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [ogImage.url] },
  };
}

// ------------------------------------------------------------ Structured data

const ORG_ID = absoluteUrl("/#organization");
const WEBSITE_ID = absoluteUrl("/#website");

export function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: site.office.street,
    addressLocality: site.office.locality,
    addressRegion: site.office.region,
    postalCode: site.office.postalCode,
    addressCountry: site.office.country,
  };
}

/** A short reference to the business for use inside other items (Product manufacturer, WebSite publisher). */
export function organizationRef() {
  return { "@type": "Organization", "@id": ORG_ID, name: site.name, url: `${site.url}/` };
}

/**
 * The business, as one entity: a LocalBusiness (a kind of Organization) at the
 * Nagpur office, serving all of India. Only details published on this site are
 * used. Opening hours, map coordinates and a price range are left out until the
 * owner confirms them (docs/content-audit.md, section 10).
 */
export function organizationJsonLd(categories: Pick<Category, "name" | "subcategories">[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": ORG_ID,
    name: site.name,
    alternateName: site.alternateNames,
    url: `${site.url}/`,
    logo: { "@type": "ImageObject", url: absoluteUrl("/apple-icon.png"), width: 180, height: 180 },
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    description: site.description,
    foundingDate: String(site.founded),
    taxID: site.gstin,
    telephone: site.phone.tel,
    ...(site.email ? { email: site.email } : {}),
    address: postalAddress(),
    areaServed: { "@type": "Country", name: "India" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phone.tel,
      ...(site.email ? { email: site.email } : {}),
      areaServed: "IN",
    },
    // One-word range names ("Slides", "Benches") use their heading, which says what kind.
    ...(categories.length
      ? { knowsAbout: categories.flatMap((c) => [c.name, ...c.subcategories.map((s) => (/\s/.test(s.name) ? s.name : (s.heading ?? s.name)))]) }
      : {}),
    sameAs: [site.social.youtube],
  };
}

/** The website itself. Its name and alternate names feed the site name Google shows above results. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${site.url}/`,
    name: site.name,
    alternateName: site.alternateNames,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

/**
 * Product structured data. There is deliberately no Offer, price, rating or
 * review: every item is sold by quotation, and the site has no published reviews.
 * Google therefore does not show product rich results for these pages, and
 * Search Console may list them under "Product snippets" as missing offers,
 * review or aggregateRating. That is expected; do not add invented values.
 */
export function productJsonLd({ product, category, sub, images, url }: { product: Product; category: Category; sub: Subcategory; images: ImageAsset[]; url: string }) {
  const material = product.specs.find((s) => /^(material|materials|main material)$/i.test(s.label))?.value;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl(url)}#product`,
    name: product.name,
    description: [product.summary, ...product.description].join(" "),
    url: absoluteUrl(url),
    image: images.map((i) => absoluteUrl(i.src)),
    category: `${category.name} > ${sub.name}`,
    ...(material ? { material } : {}),
    brand: { "@type": "Brand", name: site.name },
    manufacturer: organizationRef(),
    additionalProperty: product.specs.map((x) => ({ "@type": "PropertyValue", name: x.label, value: x.value })),
  };
}

/**
 * FAQ structured data for questions shown on the page. Google limits FAQ rich
 * results to a few authoritative government and health sites, so this mainly
 * helps other search engines and assistants read the answers.
 */
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

/** @deprecated The business is now one entity; use organizationJsonLd(). Kept so existing imports still build. */
export function localBusinessJsonLd() {
  return organizationJsonLd();
}
