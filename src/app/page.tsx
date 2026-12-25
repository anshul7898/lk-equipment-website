import Image from "next/image";
import Link from "next/link";
import { Suspense, type CSSProperties } from "react";

import { CategoryTile } from "@/components/category-tile";
import { ClientShowcase } from "@/components/client-section";
import { CountUp } from "@/components/count-up";
import { ContactFormFromParams, EnquiryForm } from "@/components/enquiry-form";
import { LaneStripe } from "@/components/hero-lanes";
import { ArrowIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { ProductRail, type RailItem } from "@/components/product-rail";
import { PhoneIcon } from "@/components/site-header";
import { VideoFacade } from "@/components/video-facade";
import {
  categories,
  categoryHref,
  getProduct,
  productCard,
  productHref,
  productImages,
  products,
  productsIn,
  subcategoryCanonical,
} from "@/data/catalogue";
import { sectors } from "@/data/clients";
import { imageSets, siteImages, videoThumbnails } from "@/data/images.generated";
import { featuredVideo } from "@/data/videos";
import { organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";
import { site, telHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Water park and playground equipment manufacturer in India | L. K. Equipment",
  description:
    "Manufacturer and supplier in Nagpur of FRP water slides, aqua play stations, rain dance setups, multiplay systems, outdoor gyms and park benches across India.",
  path: "/",
  absoluteTitle: true,
});

const steps = [
  { title: "Share your requirement", text: "Call us or send the enquiry form with your site size, the age group and the equipment you have in mind." },
  { title: "Layout and design", text: "We suggest equipment and prepare a layout. For water parks, our design team prepares drawings and 3D renders." },
  { title: "Quotation", text: "You receive a quotation with the specifications for each item." },
  { title: "Manufacturing", text: "Equipment is fabricated and finished at our works in Nagpur." },
  { title: "Delivery and installation", text: "Items are packed for the journey and sent by road or cargo. Our team supports installation on site." },
  { title: "After-sales support", text: "After handover, we remain available for service and support." },
];

const tileImages: Record<string, string> = {
  "water-park-equipment": "multilane-racer-slide",
  "playground-equipment": "frp-multiplay-station",
  "outdoor-gym-equipment": "park-gym-setup",
  "park-furniture": "cast-iron-bench",
};

/** Featured products, alternating between the ranges so "All ranges" shows variety from the first card. */
const featured = [
  "multilane-racer-slide",
  "frp-multiplay-station",
  "park-gym-setup",
  "frp-strip-cast-iron-bench",
  "aqua-multiplay-station",
  "children-park-multiplay-station",
  "surf-board",
  "cast-iron-bench",
  "spiral-tube-slide",
  "lldpe-multiplay-station",
  "rower",
  "kids-water-play-setup",
  "arch-swing",
  "four-seater-merry-go-round",
  "pendulum-slide",
  "abc-climber",
];

const HERO_PRODUCT = "multilane-racer-slide";

export default function HomePage() {
  const heroProduct = getProduct(HERO_PRODUCT);
  const [hero, heroThumb] = imageSets[HERO_PRODUCT];
  const waterProducts = productsIn("water-park-equipment");
  const mosaic = [
    productImages("spiral-tube-slide")[2],
    productImages("wave-family-slide")[0],
    productImages("aqua-multiplay-station")[0],
    productImages("slide-tower")[0],
  ];
  const workshop = siteImages["workshop-slides"];
  const [water, ...others] = categories;
  // One link per equipment type, to the page that ranks for it (see subcategoryCanonical).
  const equipmentTypes = [
    ...new Map(
      categories.flatMap((c) =>
        c.subcategories.map((s) => {
          const href = subcategoryCanonical(c, s);
          // One-word names ("Slides", "Benches") need their range to make sense out of context.
          return [href, { href, label: /\s/.test(s.name) ? s.name : (s.heading ?? s.name), lane: c.lane }] as const;
        }),
      ),
    ).values(),
  ];
  const railItems: RailItem[] = featured.flatMap((slug) => {
    const p = getProduct(slug);
    return p ? [{ ...productCard(p), category: p.category }] : [];
  });

  return (
    <>
      <JsonLd data={[organizationJsonLd(categories), websiteJsonLd()]} />

      {/* Hero: one installation photo, full bleed, with the headline set over its darker side. */}
      <section className="relative isolate overflow-hidden bg-abyss text-white" aria-labelledby="hero-heading">
        <div className="hero-media absolute inset-0 -z-10">
          <div className="hero-photo absolute inset-0">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-[64%_45%] saturate-[1.15]"
              placeholder="blur"
              blurDataURL={hero.blurDataURL}
            />
          </div>
          {/* Phones: an even veil with a deep base for the text. Wider screens: dark behind the text only, so the slides' gelcoat colours stay vivid. */}
          <span aria-hidden className="absolute inset-0 bg-abyss/55 md:bg-[linear-gradient(90deg,var(--color-abyss)_0%,rgb(4_21_42/0.82)_28%,rgb(4_21_42/0.18)_56%,rgb(4_21_42/0)_100%)]" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-abyss via-abyss/80 to-transparent md:h-1/3 md:from-abyss/85 md:via-abyss/20" />
          {/* A cool, watery glow rising behind the text block. */}
          <span aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_60%_at_0%_100%,rgb(0_174_239/0.22),transparent_70%)]" />
        </div>

        <div className="container-page relative flex min-h-[min(94svh,56rem)] flex-col justify-end pb-14 pt-20 md:pb-20 md:pt-24 lg:min-h-[min(90svh,58rem)]">
          {/* The h1 names what the company is; the slogan below it is display text. */}
          <h1
            id="hero-heading"
            className="hero-fade inline-flex items-center gap-3 self-start rounded-full bg-white/10 py-2 pl-3 pr-4 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-md md:text-base"
            style={{ "--step": -3 } as CSSProperties}
          >
            <LaneStripe className="h-1.5 w-10 shrink-0 overflow-hidden rounded-full" />
            Water park and playground equipment manufacturer in Nagpur, India
          </h1>
          {/* Two parallel sentences, set as a pair: the first heavy, the second light. Sized by width and height so the buttons stay above the fold on laptops. */}
          <p className="mt-6 max-w-[17ch] font-widest text-[clamp(2rem,min(5.2vw,7.6svh)+0.6rem,5.1rem)] leading-[0.98] tracking-[-0.015em] text-balance">
            <span className="hero-line font-extrabold">
              <span>Engineering exciting experiences.</span>
            </span>{" "}
            <span className="hero-line font-normal text-white/90" style={{ "--line": 1 } as CSSProperties}>
              <span>Building extraordinary play spaces.</span>
            </span>
          </p>
          <p className="hero-fade mt-6 max-w-[54ch] text-foam md:text-lg" style={{ "--step": 0 } as CSSProperties}>
            We design and manufacture FRP water slides, aqua play stations, multiplay systems, outdoor gyms and park furniture for resorts, schools,
            municipal parks and housing societies across India.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-3 gap-y-4" style={{ "--step": 1 } as CSSProperties}>
            <Link href="/products" className="btn btn-primary px-6 shadow-[0_14px_30px_-14px_rgb(255_194_26/0.8)]">
              Explore our products
              <ArrowIcon />
            </Link>
            <Link href="/request-a-quote" className="btn btn-outline-light bg-white/10 px-6 backdrop-blur-md">
              Request a quote
            </Link>
            <a href={telHref()} className="group ml-1 inline-flex items-center gap-3 rounded-full py-1 pr-2 sm:ml-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-yellow/15 text-yellow ring-1 ring-yellow/40 transition-colors group-hover:bg-yellow group-hover:text-navy">
                <PhoneIcon />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-medium text-foam">Or call us</span>
                <span className="block font-extrabold text-yellow tabular underline decoration-yellow/0 decoration-2 underline-offset-4 transition-colors group-hover:decoration-yellow">
                  {site.phone.display}
                </span>
              </span>
            </a>
          </div>

          {heroProduct && heroThumb ? (
            <Link
              href={productHref(heroProduct)}
              className="hero-fade group absolute bottom-20 right-5 hidden max-w-xs items-center gap-4 rounded-[1.25rem] bg-abyss/70 p-3 pr-5 ring-1 ring-white/20 backdrop-blur-md transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-abyss/90 lg:flex xl:right-8"
              style={{ "--step": 3 } as CSSProperties}
            >
              <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                <Image src={heroThumb.src} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-foam">In the photo</span>
                <span className="block font-bold leading-snug">{heroProduct.name}</span>
              </span>
              <ArrowIcon className="h-5 w-5 shrink-0" />
            </Link>
          ) : null}
        </div>
        <LaneStripe animate="draw" className="absolute inset-x-0 bottom-0" />
      </section>

      {/* Ranges */}
      <section className="container-page py-16 md:py-24" aria-labelledby="range-heading">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2 id="range-heading" className="font-wide text-[2rem] leading-tight md:text-[2.75rem]">
              Much more than water slides
            </h2>
            <p className="reveal mt-4 text-lg text-slate">
              Four product ranges, from single pieces to complete installations: equipment for water parks, children&apos;s playgrounds, open-air gyms
              and public seating.
            </p>
          </div>
          <Link href="/products" className="group reveal inline-flex shrink-0 items-center gap-2 font-bold text-cyan-ink hover:underline">
            See all {products.length} products
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
        <ul className="reveal-group mt-10 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          <li className="lg:col-span-2 lg:row-span-2">
            <CategoryTile category={water} image={imageSets[tileImages[water.slug]]?.[0]} size="large" />
          </li>
          {others.slice(0, 2).map((c) => (
            <li key={c.slug}>
              <CategoryTile category={c} image={imageSets[tileImages[c.slug]]?.[0]} />
            </li>
          ))}
          <li className="lg:col-span-3">
            <CategoryTile category={others[2]} image={imageSets[tileImages[others[2].slug]]?.[0]} size="wide" />
          </li>
        </ul>
        <nav aria-labelledby="types-heading" className="reveal mt-12">
          <h3 id="types-heading" className="text-lg font-extrabold">
            Find equipment by type
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {equipmentTypes.map((t) => (
              <li key={t.href} data-lane={t.lane}>
                <Link href={t.href} className="chip">
                  <span aria-hidden className="lane-bar h-2 w-2 rounded-full" />
                  {t.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      {/* Featured products */}
      <section className="overflow-hidden bg-spray" aria-labelledby="featured-heading">
        <div className="container-page py-16 md:py-24">
          <div className="max-w-3xl">
            <h2 id="featured-heading" className="font-wide text-[2rem] leading-tight md:text-[2.75rem]">
              Featured equipment
            </h2>
            <p className="reveal mt-4 text-lg text-slate">
              A selection from each range. Choose a range to narrow the list, then swipe or use the arrows to browse.
            </p>
          </div>
          <div className="mt-9">
            <ProductRail items={railItems} categories={categories.map((c) => ({ value: c.slug, label: c.shortName }))} />
          </div>
        </div>
      </section>

      {/* Water parks */}
      <section className="relative isolate overflow-hidden bg-navy text-white" aria-labelledby="water-heading" data-lane="cyan">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_0%_100%,rgb(11_90_143/0.55),transparent_70%)]" />
        <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <span aria-hidden className="lane-bar block h-1.5 w-16 rounded-full" />
            <h2 id="water-heading" className="mt-5 font-wide text-[2rem] leading-tight md:text-[2.75rem]">
              From a single slide to a complete water park
            </h2>
            <p className="reveal mt-5 max-w-[56ch] text-lg text-foam">
              We design and build FRP water slides, aqua play stations and rain dance areas, and take on complete water parks as design only, design
              and build, or turnkey projects.
            </p>
            <ul className="reveal mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {waterProducts.map((p) => (
                <li key={p.slug}>
                  <Link href={productHref(p)} className="font-semibold text-white underline decoration-cyan decoration-2 underline-offset-4 hover:decoration-white">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="reveal mt-9 flex flex-wrap gap-3">
              <Link href="/contact?type=water-park" className="btn btn-primary">
                Plan a water park project
                <ArrowIcon />
              </Link>
              <Link href={categoryHref("water-park-equipment")} className="btn btn-outline-light">
                See water park equipment
              </Link>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 md:gap-4">
            {mosaic.map((img, i) =>
              img ? (
                <li
                  key={img.src}
                  className={`reveal-media relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] [--reveal-radius:var(--radius-card)] ${i % 2 ? "lg:translate-y-8" : ""}`}
                >
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover" placeholder="blur" blurDataURL={img.blurDataURL} />
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </section>

      {/* Manufacturing */}
      <section className="bg-white" aria-labelledby="works-heading">
        <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div className="parallax reveal-media relative aspect-[4/5] overflow-hidden rounded-[var(--radius-media)] bg-spray sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image src={workshop.src} alt={workshop.alt} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" placeholder="blur" blurDataURL={workshop.blurDataURL} />
          </div>
          <div>
            <h2 id="works-heading" className="font-wide text-[2rem] leading-tight md:text-[2.75rem]">
              Made at our works in Nagpur
            </h2>
            <p className="reveal mt-5 max-w-[58ch] text-lg text-slate">
              Our premises in Nagpur has its own units for manufacturing, quality checking and warehousing. Sizes, colours and layouts can be adapted
              for each order, and we also take on contract manufacturing.
            </p>
            <dl className="reveal mt-8 grid grid-cols-2 gap-6 border-y border-mist py-7">
              <div>
                <dt className="sr-only">Premises</dt>
                <dd className="font-widest text-[clamp(2.1rem,3vw+1rem,3.1rem)] font-extrabold leading-none">
                  <CountUp value={20000} />
                </dd>
                <dd className="mt-2 text-slate">sq ft premises in Nagpur, with road access to the highway</dd>
              </div>
              <div>
                <dt className="sr-only">Product range</dt>
                <dd className="font-widest text-[clamp(2.1rem,3vw+1rem,3.1rem)] font-extrabold leading-none">
                  <CountUp value={products.length} />
                </dd>
                <dd className="mt-2 text-slate">products across four ranges</dd>
              </div>
            </dl>
            <dl className="reveal mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="font-bold">Departments</dt>
                <dd className="mt-1 text-slate">Manufacturing, quality checking, warehousing and administration</dd>
              </div>
              <div>
                <dt className="font-bold">Team</dt>
                <dd className="mt-1 text-slate">Architects, designers, quality controllers, R&amp;D staff and a skilled workforce</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-bold">Materials across the range</dt>
                <dd className="mt-1 text-slate">FRP, GI and MS steel, cast iron and LLDPE</dd>
              </div>
            </dl>
            <Link href="/manufacturing" className="btn btn-navy reveal mt-9">
              About our manufacturing
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="border-t border-mist bg-white" aria-labelledby="sectors-heading">
        <div className="container-page py-16 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="sectors-heading" className="max-w-2xl font-wide text-[2rem] leading-tight md:text-[2.75rem]">
              Who we supply
            </h2>
            <Link href="/clients" className="group inline-flex items-center gap-2 font-bold text-cyan-ink hover:underline">
              Clients and industries
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
          <ul className="reveal-group mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <li key={s.name} className="rounded-[var(--radius-card)] border border-mist bg-white p-6 shadow-[var(--shadow-card)]">
                <ul aria-hidden className="flex gap-1.5">
                  {s.categories.map((slug) => (
                    <li key={slug} data-lane={categories.find((c) => c.slug === slug)?.lane} className="lane-bar h-1.5 w-6 rounded-full" />
                  ))}
                </ul>
                <h3 className="mt-4 text-lg font-extrabold">{s.name}</h3>
                <p className="mt-2 text-slate">{s.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Customers */}
      <ClientShowcase />

      {/* Process */}
      <section className="bg-spray" aria-labelledby="process-heading">
        <div className="container-page py-16 md:py-24">
          <h2 id="process-heading" className="max-w-2xl font-wide text-[2rem] leading-tight md:text-[2.75rem]">
            How an order runs
          </h2>
          <div aria-hidden className="mt-10 hidden h-1 overflow-hidden rounded-full bg-mist lg:block">
            <div className="progress-line h-full w-full bg-[linear-gradient(90deg,var(--color-cyan),var(--color-yellow),var(--color-red),var(--color-green))]" />
          </div>
          <ol className="reveal-group mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span
                  aria-hidden
                  className="font-widest tabular inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-cyan-ink text-xl font-extrabold text-cyan-ink"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-extrabold">{s.title}</h3>
                  <p className="mt-2 text-slate">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Video */}
      <section className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center" aria-labelledby="video-heading">
        <div className="reveal-media rounded-[var(--radius-card)] [--reveal-radius:var(--radius-card)]">
          <VideoFacade id={featuredVideo.id} title={featuredVideo.title} thumbnail={videoThumbnails[featuredVideo.id]} />
        </div>
        <div>
          <h2 id="video-heading" className="font-wide text-[2rem] leading-tight md:text-[2.5rem]">
            See our work on video
          </h2>
          <p className="reveal mt-4 max-w-[52ch] text-lg text-slate">
            Watch our company video, product videos and 3D walkthroughs of water park designs prepared by our team.
          </p>
          <Link href="/videos" className="btn btn-outline reveal mt-7">
            Watch all videos
            <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="border-t border-mist bg-white" aria-labelledby="enquiry-heading">
        <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h2 id="enquiry-heading" className="font-wide text-[2rem] leading-tight md:text-[2.75rem]">
              Tell us about your project
            </h2>
            <p className="mb-8 mt-4 max-w-[58ch] text-lg text-slate">
              Describe the site and what you need. We will call you back to discuss it and send a quotation.
            </p>
            <Suspense fallback={<EnquiryForm kind="general" phone={site.phone} />}>
              <ContactFormFromParams phone={site.phone} />
            </Suspense>
          </div>
          <aside
            className="relative isolate h-fit overflow-hidden rounded-[var(--radius-media)] bg-navy p-7 text-foam shadow-[var(--shadow-lift)] md:p-9 lg:[@media(min-height:44rem)]:sticky lg:[@media(min-height:44rem)]:top-28"
            aria-label="Contact details"
          >
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_70%_at_100%_0%,rgb(11_90_143/0.7),transparent_70%)]" />
            <LaneStripe className="mb-7 h-1.5 w-16 overflow-hidden rounded-full" />
            <h3 className="text-xl font-extrabold text-white">Prefer to talk?</h3>
            <a href={telHref()} className="mt-3 block whitespace-nowrap text-[1.3rem] font-extrabold min-[400px]:text-[1.5rem] sm:text-[1.7rem] leading-tight text-white tabular hover:underline">
              {site.phone.display}
            </a>
            <h3 className="mt-7 font-bold text-white">{site.office.label}</h3>
            <address className="mt-1 not-italic">
              {site.office.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <Link href="/contact" className="link-light mt-5 inline-block font-semibold">
              Directions and other contact details
            </Link>
            <p className="mt-7 border-t border-[#ffffff26] pt-5 text-sm">
              Planning a water park?{" "}
              <Link href="/products/water-park-equipment/water-park-projects/turnkey-water-park" className="link-light">
                See how our project service works
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
