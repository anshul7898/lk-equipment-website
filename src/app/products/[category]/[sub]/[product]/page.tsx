import { ClientShowcase } from "@/components/client-section";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { WhatsAppIcon } from "@/components/contact-actions";
import { ArrowIcon } from "@/components/icons";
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
  subcategoryCanonical,
  subcategoryHref,
} from "@/data/catalogue";
import { catalogueSizeNote, modelRows, modelsFor } from "@/data/catalogue-models";
import { pageMetadata, productJsonLd } from "@/lib/seo";
import { absoluteUrl, site, telHref, whatsappHref } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, sub: p.sub, product: p.slug }));
}

/**
 * Every product page is prerendered from generateStaticParams, so navigating to
 * one loads a finished page. This only opts the route out of the instant
 * navigation check, which would otherwise want params read inside Suspense.
 */
export const instant = false;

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
  // Where the range label above the name leads: nowhere when the range page is this product's own page.
  const rangeHref = subcategoryCanonical(category, sub);
  // Models of this product in the printed catalogue. Products built from the catalogue already list them as their specifications.
  const models = modelsFor(product.slug);
  const fromCatalogue = product.origin === "catalogue";

  return (
    <>
      {/* No offers, price or rating: products are sold by quotation and have no published reviews. */}
      <JsonLd data={productJsonLd({ product, category, sub, images, url: href })} />

      <section className="container-page pb-14 pt-7 md:pb-20 md:pt-9">
        <Breadcrumbs
          items={[
            { href: "/products", label: "Products" },
            { href: categoryHref(category.slug), label: category.name },
            { href: subcategoryHref(category.slug, sub.slug), label: sub.name },
            { href, label: product.name },
          ]}
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-14">
          <ProductGallery images={images} productName={product.name} slug={product.slug} />
          {/* Stays beside the photos while they scroll, on screens tall enough to show all of it. */}
          <div data-lane={category.lane} className="lg:[@media(min-height:50rem)]:sticky lg:[@media(min-height:50rem)]:top-28">
            <p className="flex items-center gap-3 font-semibold text-slate">
              <span aria-hidden className="lane-bar inline-block h-1.5 w-10 rounded-full" />
              {rangeHref === href ? (
                sub.name
              ) : (
                <Link href={rangeHref} className="hover:underline">
                  {sub.name}
                </Link>
              )}
            </p>
            <h1 className="intro-in mt-3 font-widest text-[2.1rem] leading-[1.04] md:text-[2.9rem]">{product.name}</h1>
            <p className="mt-4 text-lg text-slate">{product.summary}</p>
            <dl className="mt-7 grid grid-cols-2 gap-3">
              {keySpecs.map((x) => (
                <div key={x.label} className="rounded-[var(--radius-card)] bg-spray px-4 py-3.5">
                  <dt className="text-sm text-slate">{x.label}</dt>
                  <dd className="mt-1 font-bold tabular">{x.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#quote" className="btn btn-primary">
                Request a quote
                <ArrowIcon />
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
                <li key={a} className="rounded-full border border-mist bg-white px-3.5 py-1.5 text-[0.95rem] font-semibold">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h2 className="font-wide text-[1.75rem] leading-tight md:text-[2.1rem]">{fromCatalogue ? "Models and sizes" : "Specifications"}</h2>
            <div className="mt-4">
              <SpecTable specs={product.specs} caption={fromCatalogue ? `${product.name}: models in our printed catalogue` : `Specifications of ${product.name}`} />
            </div>
            {product.variants ? (
              <>
                <h3 className="mb-3 mt-9 text-lg font-extrabold">{product.variants.caption}</h3>
                <VariantsTable table={product.variants} />
              </>
            ) : null}
            {models.length && !fromCatalogue ? (
              <>
                <h3 className="mb-3 mt-9 text-lg font-extrabold">Models in our printed catalogue</h3>
                <VariantsTable
                  table={{ caption: `${product.name}: models in our printed catalogue`, columns: ["Model code", "Model", "Size as printed"], rows: modelRows(models) }}
                />
              </>
            ) : null}
            <p className="mt-5 text-sm text-slate">
              {fromCatalogue
                ? catalogueSizeNote
                : models.length
                  ? `The specifications above are from our current product listing; the model table is from our printed catalogue. ${catalogueSizeNote}`
                  : "These are the specifications in our current product listing. Final sizes, materials and finishes are confirmed in your quotation."}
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
              <a href={telHref()} className="link font-extrabold text-navy tabular">
                {site.phone.display}
              </a>
            </p>
            <h3 className="mt-9 text-lg font-extrabold">How ordering works</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-slate marker:text-cyan-ink">
              <li>Your quotation lists the specifications of each item, with sizes and colours adapted to your site where needed.</li>
              <li>Equipment is packed for the journey and sent from Nagpur by road or cargo, to sites across India.</li>
              <li>Our team supports installation on site and remains available for service after handover.</li>
            </ul>
          </div>
          <div className="rounded-[var(--radius-media)] bg-white p-5 shadow-[var(--shadow-lift)] sm:p-7 md:p-10">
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
            <Link href={categoryHref(category.slug)} className="group inline-flex items-center gap-2 font-bold text-cyan-ink hover:underline">
              All {category.name.toLowerCase()}
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
          <ul className="reveal-group mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.slug}>
                <ProductCard product={productCard(p)} morph={false} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <ClientShowcase />
    </>
  );
}
