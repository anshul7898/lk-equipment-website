import Image from "next/image";
import Link from "next/link";

import { ProductFinder, type FinderItem } from "@/components/product-finder";
import { CtaBand, PageIntro } from "@/components/sections";
import { categories, categoryHref, getCategory, getSubcategory, productCard, products, productsIn } from "@/data/catalogue";
import { imageSets } from "@/data/images.generated";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Water park, playground and outdoor gym equipment",
  description:
    "The L. K. Equipment range: FRP water slides, aqua play stations, rain dance setups, multiplay systems, swings, see-saws, climbers, outdoor gyms and benches.",
  path: "/products",
});

const covers: Record<string, string> = {
  "water-park-equipment": "aqua-multiplay-station",
  "playground-equipment": "children-park-multiplay-station",
  "outdoor-gym-equipment": "park-gym-setup",
  "park-furniture": "frp-strip-cast-iron-bench",
};

export default function ProductsPage() {
  const items: FinderItem[] = products.map((p) => {
    const cat = getCategory(p.category);
    const sub = cat ? getSubcategory(cat, p.sub) : undefined;
    return {
      ...productCard(p, true),
      category: p.category,
      search: [p.name, p.summary, cat?.name, sub?.name, ...p.applications, ...p.specs.map((s) => s.value)].join(" ").toLowerCase(),
    };
  });

  return (
    <>
      <PageIntro
        crumbs={[{ href: "/products", label: "Products" }]}
        title="Our product range"
        lead="Equipment for water parks, playgrounds, outdoor gyms and parks. Every item is quoted to your requirement: choose a product to see its listed specifications, or send us your site details."
      />
      <section className="container-page py-14 md:py-20" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="sr-only">
          Product categories
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => {
            const img = imageSets[covers[c.slug]]?.[0];
            return (
              <li key={c.slug} data-lane={c.lane} className="relative overflow-hidden rounded-[var(--radius-card)] border border-mist bg-white">
                <div className="relative aspect-[16/10] bg-spray">
                  {img ? <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" placeholder="blur" blurDataURL={img.blurDataURL} /> : null}
                </div>
                <span aria-hidden className="lane-bar block h-1.5" />
                <div className="p-5">
                  <h3 className="font-wide text-xl font-extrabold leading-tight">
                    <Link href={categoryHref(c.slug)} className="after:absolute after:inset-0 after:content-[''] hover:underline">
                      {c.name}
                    </Link>
                  </h3>
                  <p className="mt-2 text-slate">{c.summary}</p>
                  <p className="mt-3 text-sm font-semibold">{productsIn(c.slug).length} products</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="border-t border-mist bg-white" aria-labelledby="all-heading">
        <div className="container-page py-14 md:py-20">
          <h2 id="all-heading" className="mb-8 font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
            All products
          </h2>
          <ProductFinder items={items} categories={categories.map((c) => ({ value: c.slug, label: c.shortName }))} />
        </div>
      </section>
      <CtaBand title="Cannot find what you need?" text="We also make equipment to custom designs. Describe your requirement and we will tell you what we can build." primary={{ href: "/contact?type=other", label: "Describe your requirement" }} />
    </>
  );
}
