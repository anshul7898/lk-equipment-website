import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/product-card";
import { CtaBand, PageIntro } from "@/components/sections";
import { categories, getCategory, productCard, productImages, productsIn, subcategoryHref } from "@/data/catalogue";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[category]">) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const first = productsIn(category.slug)[0];
  return pageMetadata({
    title: category.seoTitle,
    description: category.seoDescription,
    path: `/products/${category.slug}`,
    image: first ? productImages(first.slug)[0] : undefined,
  });
}

export default async function CategoryPage({ params }: PageProps<"/products/[category]">) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <>
      <PageIntro crumbs={[{ href: "/products", label: "Products" }, { href: `/products/${category.slug}`, label: category.name }]} title={category.name} lane={category.lane}>
        <div className="mt-5 max-w-[64ch] space-y-4 text-lg text-slate">
          {category.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <nav aria-label={`${category.name} sections`} className="mt-7">
          <ul className="flex flex-wrap gap-2">
            {category.subcategories.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="inline-flex rounded-full border-2 border-navy bg-white px-4 py-2 font-semibold hover:bg-navy hover:text-white">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      {category.subcategories.map((s, i) => {
        const list = productsIn(category.slug, s.slug);
        return (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-heading`} className={`scroll-mt-24 ${i % 2 ? "bg-spray" : "bg-white"}`}>
            <div className="container-page py-14 md:py-20">
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 id={`${s.slug}-heading`} className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
                    {s.name}
                  </h2>
                  <p className="mt-2 max-w-[60ch] text-lg text-slate">{s.summary}</p>
                </div>
                <Link href={subcategoryHref(category.slug, s.slug)} className="link shrink-0 font-semibold">
                  {s.name}: {list.length} {list.length === 1 ? "product" : "products"}
                </Link>
              </div>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {list.map((p) => (
                  <li key={p.slug}>
                    <ProductCard product={productCard(p)} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
