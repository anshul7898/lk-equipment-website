import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/product-card";
import { CtaBand, PageIntro } from "@/components/sections";
import { categories, categoryHref, getCategory, getSubcategory, productCard, productImages, productsIn, subcategoryHref } from "@/data/catalogue";
import { pageMetadata } from "@/lib/seo";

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
    title: sub.seoTitle ?? `${sub.name}: ${category.name.toLowerCase()}`,
    description: `${sub.summary} ${category.name} made by L. K. Equipment in Nagpur. Request a quote.`,
    path: subcategoryHref(category.slug, sub.slug),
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
        title={sub.name}
        lead={sub.summary}
        lane={category.lane}
      />
      <section className="container-page py-14 md:py-20" aria-label={`${sub.name} products`}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <li key={p.slug}>
              <ProductCard product={productCard(p)} headingLevel={2} />
            </li>
          ))}
        </ul>
      </section>
      {siblings.length ? (
        <section className="border-t border-mist bg-spray" aria-labelledby="more-heading">
          <div className="container-page py-12 md:py-14">
            <h2 id="more-heading" className="text-xl font-extrabold">
              More {category.name.toLowerCase()}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {siblings.map((x) => (
                <li key={x.slug}>
                  <Link href={subcategoryHref(category.slug, x.slug)} className="inline-flex rounded-full border-2 border-navy bg-white px-4 py-2 font-semibold hover:bg-navy hover:text-white">
                    {x.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <CtaBand />
    </>
  );
}
