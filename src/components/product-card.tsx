import Image from "next/image";
import Link from "next/link";

import type { ImageAsset } from "@/data/images.generated";

export type ProductCardData = {
  slug: string;
  href: string;
  name: string;
  summary: string;
  lane: string;
  image?: ImageAsset;
  categoryName?: string;
};

export function ProductCard({ product, headingLevel = 3 }: { product: ProductCardData; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const { image } = product;
  return (
    <article data-lane={product.lane} className="relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-mist bg-white">
      <div className="relative aspect-[4/3] bg-spray">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover"
            placeholder="blur"
            blurDataURL={image.blurDataURL}
          />
        ) : null}
      </div>
      <span aria-hidden className="lane-bar h-1.5" />
      <div className="flex flex-1 flex-col p-5">
        {product.categoryName ? <p className="mb-1 text-sm text-slate">{product.categoryName}</p> : null}
        <Heading className="text-[1.15rem] font-extrabold leading-snug">
          <Link href={product.href} className="after:absolute after:inset-0 after:content-[''] hover:underline">
            {product.name}
          </Link>
        </Heading>
        <p className="mt-2 text-base text-slate">{product.summary}</p>
      </div>
    </article>
  );
}
