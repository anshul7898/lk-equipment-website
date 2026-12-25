import Image from "next/image";
import Link from "next/link";

import { categoryHref, productsIn, type Category } from "@/data/catalogue";
import type { ImageAsset } from "@/data/images.generated";

import { ArrowIcon } from "./icons";

/**
 * A product range as a photo card: the photo fills the card, the range name,
 * summary and product count sit on a dark fade at the bottom, and the whole
 * card links to the range. On pointer devices the photo eases in and the lane
 * bar stretches; on touch screens everything is visible without hover.
 */
export function CategoryTile({
  category,
  image,
  size = "default",
  headingLevel = 3,
  sizes,
  className = "",
  eager = false,
}: {
  category: Category;
  image?: ImageAsset;
  size?: "large" | "wide" | "default";
  headingLevel?: 2 | 3;
  sizes?: string;
  /** Extra classes for the card, such as a taller minimum height. */
  className?: string;
  /** Load the photo straight away, at high priority: for a tile that is on screen when the page opens. */
  eager?: boolean;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const count = productsIn(category.slug).length;
  const large = size === "large";
  const wide = size === "wide";
  return (
    <article
      data-lane={category.lane}
      className={`card-zoom group relative isolate flex h-full overflow-hidden rounded-[var(--radius-media)] bg-navy text-white shadow-[var(--shadow-card)] transition-[translate,box-shadow] duration-500 ease-out-expo has-[:focus-visible]:shadow-[var(--shadow-lift)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-[var(--shadow-lift)] ${
        large ? "min-h-[26rem] lg:min-h-[36rem]" : wide ? "min-h-[16rem] md:min-h-[15rem]" : "min-h-[19rem]"
      } ${className}`}
    >
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes ?? (large ? "(min-width: 1024px) 66vw, 100vw" : wide ? "(min-width: 1248px) 1184px, 100vw" : "(min-width: 1024px) 33vw, 100vw")}
          className="-z-10 object-cover"
          loading={eager ? "eager" : undefined}
          fetchPriority={eager ? "high" : undefined}
          placeholder="blur"
          blurDataURL={image.blurDataURL}
        />
      ) : null}
      <span aria-hidden className="absolute inset-0 -z-10 bg-abyss/0 transition-colors duration-500 group-hover:bg-abyss/25" />
      <div className={`relative mt-auto w-full p-6 md:p-8 ${wide ? "md:flex md:items-end md:justify-between md:gap-8" : ""}`}>
        {/* The backing follows the text block: at least 88% abyss behind every line of text on any photo and any card
            height, fading out over the 6rem above it. */}
        <span
          aria-hidden
          className="absolute inset-x-0 -top-24 bottom-0 -z-10 bg-[linear-gradient(to_top,var(--color-abyss)_0%,rgb(4_21_42/0.88)_calc(100%-6rem),rgb(4_21_42/0)_100%)]"
        />
        <div>
          <span aria-hidden className="lane-bar block h-1.5 w-14 origin-left rounded-full transition-transform duration-500 ease-out-expo group-hover:scale-x-[1.8]" />
          <Heading className={`mt-4 font-wide font-extrabold leading-tight ${large ? "text-[2rem] md:text-[2.75rem]" : "text-[1.6rem]"}`}>
            <Link href={categoryHref(category.slug)} className="after:absolute after:inset-0 after:content-['']">
              {category.name}
            </Link>
          </Heading>
          <p className={`mt-2 text-foam ${large ? "max-w-[44ch] text-lg" : "max-w-[40ch]"}`}>{category.summary}</p>
        </div>
        <p className={`mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 ${wide ? "md:mt-0 md:shrink-0" : ""}`}>
          <span className="text-sm font-semibold text-foam">{count} products</span>
          <span aria-hidden className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-navy transition-colors group-hover:bg-yellow">
            View products
            <ArrowIcon className="h-4 w-4" />
          </span>
        </p>
      </div>
    </article>
  );
}
