import { CategoryTile } from "@/components/category-tile";
import { ClientShowcase } from "@/components/client-section";
import { ProductFinder, type FinderItem } from "@/components/product-finder";
import { CtaBand, PageIntro } from "@/components/sections";
import { categories, getCategory, getSubcategory, productCard, products } from "@/data/catalogue";
import { imageSets } from "@/data/images.generated";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Water park, playground and outdoor gym equipment range",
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
        title="Water park, playground and outdoor gym equipment"
        lead="Equipment for water parks, playgrounds, outdoor gyms and parks. Every item is quoted to your requirement: choose a product to see its listed specifications, or send us your site details."
        image={imageSets["spiral-tube-slide"]?.[0]}
      />
      <section className="container-page py-14 md:py-20" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="sr-only">
          Product categories
        </h2>
        <ul className="reveal-group grid gap-5 md:grid-cols-2">
          {categories.map((c, i) => (
            <li key={c.slug}>
              {/* The first tile is on screen as the page opens on phones, and is then its largest element. */}
              <CategoryTile
                category={c}
                image={imageSets[covers[c.slug]]?.[0]}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="md:min-h-[24rem]"
                eager={i === 0}
              />
            </li>
          ))}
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
      <ClientShowcase />
      <CtaBand title="Cannot find what you need?" text="We also make equipment to custom designs. Describe your requirement and we will tell you what we can build." primary={{ href: "/contact?type=other", label: "Describe your requirement" }} />
    </>
  );
}
