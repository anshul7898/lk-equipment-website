import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { WhatsAppIcon } from "@/components/contact-actions";
import { EnquiryForm } from "@/components/enquiry-form";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { SpecTable, VariantsTable } from "@/components/sections";
import {
  categoryHref,
  getCategory,
  getProduct,
  getSubcategory,
  productCard,
  productHref,
  productImages,
  products,
  relatedProducts,
  subcategoryHref,
} from "@/data/catalogue";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, site, telHref, whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, sub: p.sub, product: p.slug }));
}

function load(categorySlug: string, subSlug: string, productSlug: string) {
  const product = getProduct(productSlug);
  if (!product || product.category !== categorySlug || product.sub !== subSlug) return null;
  const category = getCategory(product.category);
  const sub = category ? getSubcategory(category, product.sub) : undefined;
  return category && sub ? { product, category, sub } : null;
}

export async function generateMetadata({ params }: PageProps<"/products/[category]/[sub]/[product]">) {
  const { category, sub, product: slug } = await params;
  const found = load(category, sub, slug);
  if (!found) return {};
  const { product } = found;
  return pageMetadata({
    title: product.seoTitle ?? product.name,
    description: product.seoDescription ?? product.summary,
    path: productHref(product),
    image: productImages(product.slug)[0],
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[category]/[sub]/[product]">) {
  const { category: c, sub: s, product: slug } = await params;
  const found = load(c, s, slug);
  if (!found) notFound();
  const { product, category, sub } = found;
  const images = productImages(product.slug);
  const href = productHref(product);
  const keySpecs = product.specs.slice(0, 4);
  const wa = whatsappHref(`Hello L. K. Equipment, I would like a quotation for ${product.name}. ${absoluteUrl(href)}`);
  const related = relatedProducts(product);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: [product.summary, ...product.description].join(" "),
          url: absoluteUrl(href),
          image: images.map((i) => absoluteUrl(i.src)),
          category: `${category.name} > ${sub.name}`,
          brand: { "@type": "Brand", name: site.name },
          manufacturer: { "@type": "Organization", name: site.name, url: site.url },
          additionalProperty: product.specs.map((x) => ({ "@type": "PropertyValue", name: x.label, value: x.value })),
        }}
      />

      <section className="container-page pb-14 pt-7 md:pb-20 md:pt-9">
        <Breadcrumbs
          items={[
            { href: "/products", label: "Products" },
            { href: categoryHref(category.slug), label: category.name },
            { href: subcategoryHref(category.slug, sub.slug), label: sub.name },
            { href, label: product.name },
          ]}
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <ProductGallery images={images} productName={product.name} />
          <div data-lane={category.lane}>
            <p className="flex items-center gap-3 font-semibold text-slate">
              <span aria-hidden className="lane-bar inline-block h-1.5 w-10 rounded-full" />
              <Link href={subcategoryHref(category.slug, sub.slug)} className="hover:underline">
                {sub.name}
              </Link>
            </p>
            <h1 className="mt-3 font-wide text-[2.1rem] leading-[1.06] md:text-[2.75rem]">{product.name}</h1>
            <p className="mt-4 text-lg text-slate">{product.summary}</p>
            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-mist py-6">
              {keySpecs.map((x) => (
                <div key={x.label}>
                  <dt className="text-sm text-slate">{x.label}</dt>
                  <dd className="mt-1 font-bold tabular">{x.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#quote" className="btn btn-primary">
                Request a quote
              </a>
              <a href={telHref()} className="btn btn-outline tabular">
                Call {site.phone.display}
              </a>
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f8f4e] text-white hover:bg-[#187540]">
                  <WhatsAppIcon />
                  Ask on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
            </div>
            <p className="mt-5 text-sm text-slate">
              Prices depend on size, materials, quantity and delivery location, so each order is quoted separately.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-mist" aria-label="Product details">
        <div className="container-page grid grid-cols-1 gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <h2 className="font-wide text-[1.75rem] leading-tight md:text-[2.1rem]">About this product</h2>
            <div className="prose-lk mt-5 text-lg">
              {product.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <h3 className="mt-10 text-lg font-extrabold">Where it is used</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.applications.map((a) => (
                <li key={a} className="rounded-full bg-spray px-3.5 py-1.5 text-[0.95rem] font-semibold">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h2 className="font-wide text-[1.75rem] leading-tight md:text-[2.1rem]">Specifications</h2>
            <div className="mt-4">
              <SpecTable specs={product.specs} caption={`Specifications of ${product.name}`} />
            </div>
            {product.variants ? (
              <>
                <h3 className="mb-3 mt-9 text-lg font-extrabold">{product.variants.caption}</h3>
                <VariantsTable table={product.variants} />
              </>
            ) : null}
            <p className="mt-5 text-sm text-slate">
              These are the specifications in our current product listing. Final sizes, materials and finishes are confirmed in your quotation.
            </p>
          </div>
        </div>
      </section>

      <section id="quote" className="scroll-mt-24 bg-spray" aria-labelledby="quote-heading">
        <div className="container-page grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
          <div>
            <h2 id="quote-heading" className="font-wide text-[1.75rem] leading-tight md:text-[2.1rem]">
              Request a quote for this product
            </h2>
            <p className="mt-4 text-lg text-slate">
              Tell us the quantity, the site and any changes you need. We will contact you with a quotation.
            </p>
            <p className="mt-6">
              Prefer to talk? Call{" "}
              <a href={telHref()} className="link font-semibold tabular">
                {site.phone.display}
              </a>
            </p>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-5 shadow-[0_1px_0_rgb(10_43_78_/_0.06)] sm:p-7 md:p-9">
            <EnquiryForm kind="product" product={{ slug: product.slug, name: product.name }} phone={site.phone} />
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="container-page py-14 md:py-20" aria-labelledby="related-heading">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="related-heading" className="font-wide text-[1.75rem] leading-tight md:text-[2.1rem]">
              Related products
            </h2>
            <Link href={categoryHref(category.slug)} className="link font-semibold">
              All {category.name.toLowerCase()}
            </Link>
          </div>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={productCard(p)} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
