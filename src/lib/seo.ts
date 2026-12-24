import type { Metadata } from "next";

import type { ImageAsset } from "@/data/images.generated";

import { absoluteUrl, site } from "./site";

export const DEFAULT_OG_IMAGE = { url: "/og/lk-equipment.jpg", width: 1200, height: 630, alt: "L. K. Equipment, water park and playground equipment manufacturer in Nagpur" };

type PageMeta = {
  title: string;
  description: string;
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

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    url: site.url,
    logo: absoluteUrl("/icon.svg"),
    foundingDate: String(site.founded),
    telephone: site.phone.tel,
    ...(site.email ? { email: site.email } : {}),
    address: postalAddress(),
    sameAs: [site.social.youtube],
  };
}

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

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    url: site.url,
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    telephone: site.phone.tel,
    ...(site.email ? { email: site.email } : {}),
    address: postalAddress(),
    areaServed: "IN",
    parentOrganization: { "@id": absoluteUrl("/#organization") },
  };
}
