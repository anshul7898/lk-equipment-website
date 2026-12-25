import { ClientShowcase } from "@/components/client-section";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FaqSection } from "@/components/buyer-guide";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { CtaBand, PageIntro } from "@/components/sections";
import {
  categories,
  categoryHref,
  getCategory,
  getSubcategory,
  productCard,
  productImages,
  productsIn,
  subcategoryCanonical,
  subcategoryHref,
} from "@/data/catalogue";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

/**
 * Every page here is prerendered from generateStaticParams, so navigating to
 * one loads a finished page. This only opts the route out of the instant
 * navigation check, which would otherwise want params read inside Suspense.
 */
export const instant = false;

export function generateStaticParams() {
  return categories.flatMap((c) => c.subcategories.map((s) => ({ category: c.slug, sub: s.slug })));
}

function load(categorySlug: string, subSlug: string) {
  const category = getCategory(categorySlug);
  const sub = category ? getSubcategory(category, subSlug) : undefined;
  return category && sub ? { category, sub } : null;
}

export async function generateMetadata({ params }: PageProps<"/products/[category]/[sub]">) {
  const { category: c, sub: s } = await params;
  const found = load(c, s);
  if (!found) return {};
  const { category, sub } = found;
  const list = productsIn(category.slug, sub.slug);
  return pageMetadata({
    title: sub.seoTitle,
    description: sub.seoDescription,
    // Ranges that repeat their category page or a single product page point search engines there instead.
    path: subcategoryCanonical(category, sub),
    image: list[0] ? productImages(list[0].slug)[0] : undefined,
  });
}

export default async function SubcategoryPage({ params }: PageProps<"/products/[category]/[sub]">) {
  const { category: c, sub: s } = await params;
  const found = load(c, s);
  if (!found) notFound();
  const { category, sub } = found;
  const list = productsIn(category.slug, sub.slug);
  const siblings = category.subcategories.filter((x) => x.slug !== sub.slug);

  return (
    <>
      <PageIntro
        crumbs={[
          { href: "/products", label: "Products" },
          { href: categoryHref(category.slug), label: category.name },
          { href: subcategoryHref(category.slug, sub.slug), label: sub.name },
        ]}
        title={sub.heading ?? sub.name}
        lead={sub.summary}
        lane={category.lane}
        image={list[0] ? productImages(list[0].slug)[0] : undefined}
      >
        <div className="mt-5 max-w-[64ch] space-y-4 text-foam">
          {sub.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </PageIntro>
      <section className="container-page py-14 md:py-20" aria-label={`${sub.name} products`}>
        {/* The page's main content: shown at once, without the scroll reveal. */}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <li key={p.slug}>
              <ProductCard product={productCard(p)} headingLevel={2} priority={i === 0} />
            </li>
          ))}
        </ul>
      </section>
      {sub.faqs?.length ? (
        <>
          <FaqSection id="faq" title={`${sub.name}: questions buyers ask`} faqs={sub.faqs} />
          <JsonLd data={faqJsonLd(sub.faqs)} />
        </>
      ) : null}
      {siblings.length ? (
        <section className="border-t border-mist bg-spray" aria-labelledby="more-heading">
          <div className="container-page py-12 md:py-14">
            <h2 id="more-heading" className="text-xl font-extrabold">
              More {category.name.toLowerCase()}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {siblings.map((x) => (
                <li key={x.slug}>
                  <Link href={subcategoryCanonical(category, x)} className="chip">
                    {x.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={categoryHref(category.slug)} className="chip">
                  All {category.name.toLowerCase()}
                </Link>
              </li>
            </ul>
          </div>
        </section>
      ) : null}
      <ClientShowcase />
      <CtaBand />
    </>
  );
}
