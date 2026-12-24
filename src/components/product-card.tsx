import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import type { ImageAsset } from "@/data/images.generated";

import { ArrowIcon } from "./icons";

export type ProductCardData = {
  slug: string;
  href: string;
  name: string;
  summary: string;
  lane: string;
  image?: ImageAsset;
  categoryName?: string;
};

/** Name shared by a product's card photo and its product page photo, so the browser can morph one into the other. */
export function productPhotoTransitionName(slug: string) {
  return `product-${slug}`;
}

export function ProductCard({
  product,
  headingLevel = 3,
  morph = true,
  sizes = "(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw",
  priority = false,
}: {
  product: ProductCardData;
  headingLevel?: 2 | 3;
  /** Morph the photo into the product page photo on navigation. Off where the same product could also be the page's own product. */
  morph?: boolean;
  sizes?: string;
  /** The first card of a listing at the top of the page: its photo is usually the largest thing on screen, so load it first. */
  priority?: boolean;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const { image } = product;
  const photo = (
    <div className="relative aspect-[4/3] overflow-hidden bg-spray">
      {image ? <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          loading={priority ? "eager" : undefined}
          fetchPriority={priority ? "high" : undefined}
          className="object-cover"
          placeholder="blur"
          blurDataURL={image.blurDataURL}
        /> : null}
    </div>
  );
  return (
    <article
      data-lane={product.lane}
      className="card-lift card-zoom group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-mist bg-white shadow-[var(--shadow-card)]"
    >
      {morph ? (
        <ViewTransition name={productPhotoTransitionName(product.slug)} share="morph" default="none">
          {photo}
        </ViewTransition>
      ) : (
        photo
      )}
      <span aria-hidden className="lane-bar h-1.5" />
      <div className="flex flex-1 flex-col p-5">
        {product.categoryName ? <p className="mb-1 text-sm text-slate">{product.categoryName}</p> : null}
        <Heading className="text-[1.15rem] font-extrabold leading-snug">
          {/* The link covers the whole card; the visible arrow row below is part of its target area. */}
          <Link href={product.href} className="after:absolute after:inset-0 after:content-[''] group-hover:underline">
            {product.name}
          </Link>
        </Heading>
        <p className="mt-2 text-base text-slate">{product.summary}</p>
        <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[0.95rem] font-bold text-cyan-ink">
          View details
          <ArrowIcon className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}
