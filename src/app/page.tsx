import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { ContactFormFromParams, EnquiryForm } from "@/components/enquiry-form";
import { HeroLanes } from "@/components/hero-lanes";
import { JsonLd } from "@/components/json-ld";
import { VideoFacade } from "@/components/video-facade";
import { categories, categoryHref, productHref, productImages, productsIn } from "@/data/catalogue";
import { sectors } from "@/data/clients";
import { imageSets, siteImages, videoThumbnails } from "@/data/images.generated";
import { featuredVideo } from "@/data/videos";
import { localBusinessJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";
import { site, telHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Water park and playground equipment manufacturer in Nagpur | L. K. Equipment",
  description:
    "L. K. Equipment, Nagpur, makes FRP water slides, aqua play stations, rain dance setups, multiplay systems, swings, climbers, outdoor gyms and park benches.",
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

export default function HomePage() {
  const hero = imageSets["multilane-racer-slide"][0];
  const waterProducts = productsIn("water-park-equipment");
  const mosaic = [
    productImages("spiral-tube-slide")[2],
    productImages("wave-family-slide")[0],
    productImages("aqua-multiplay-station")[0],
    productImages("slide-tower")[0],
  ];
  const workshop = siteImages["workshop-slides"];
  const [water, ...others] = categories;

  return (
    <>
      <JsonLd data={[organizationJsonLd(), localBusinessJsonLd()]} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <HeroLanes className="absolute inset-0 -z-10 h-full w-full opacity-90" />
        <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-12 lg:py-24">
          <div>
            <h1 className="font-widest text-[clamp(1.85rem,8.6vw,2.4rem)] leading-[1.03] sm:text-[3.1rem] lg:text-[3.05rem] xl:text-[3.85rem]">
              Water park and playground equipment, made in Nagpur
            </h1>
            <p className="mt-6 max-w-[58ch] text-lg text-foam">
              L. K. Equipment manufactures FRP water slides, aqua play stations, multiplay systems, swings, see-saws, climbers, outdoor gym equipment,
              park benches and rain dance setups for resorts, schools, municipal parks and housing societies.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn btn-primary">
                Explore our products
              </Link>
              <Link href="/request-a-quote" className="btn btn-outline-light">
                Request a quote
              </Link>
            </div>
            <p className="mt-6 text-foam">
              <Link href="/contact" className="link-light font-semibold">
                Contact us
              </Link>{" "}
              or call{" "}
              <a href={telHref()} className="link-light font-semibold tabular">
                {site.phone.display}
              </a>
            </p>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] shadow-[0_30px_60px_-30px_rgb(0_0_0_/_0.6)]">
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                preload
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
                placeholder="blur"
                blurDataURL={hero.blurDataURL}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Range */}
      <section className="container-page py-16 md:py-24" aria-labelledby="range-heading">
        <div className="max-w-3xl">
          <h2 id="range-heading" className="font-wide text-[2rem] leading-tight md:text-[2.75rem]">
            Much more than water slides
          </h2>
          <p className="mt-4 text-lg text-slate">
            Four product ranges, from single pieces to complete installations: equipment for water parks, children&apos;s playgrounds, open-air gyms and
            public seating.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          <CategoryTile category={water} imageSet={tileImages[water.slug]} large />
          {others.slice(0, 2).map((c) => (
            <CategoryTile key={c.slug} category={c} imageSet={tileImages[c.slug]} />
          ))}
        </div>
        <div className="mt-5">
          <CategoryTile category={others[2]} imageSet={tileImages[others[2].slug]} wide />
        </div>
      </section>

      {/* Water parks */}
      <section className="bg-navy text-white" aria-labelledby="water-heading" data-lane="cyan">
        <div className="container-page grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <span aria-hidden className="lane-bar block h-1.5 w-16 rounded-full" />
            <h2 id="water-heading" className="mt-5 font-wide text-[2rem] leading-tight md:text-[2.75rem]">
              From a single slide to a complete water park
            </h2>
            <p className="mt-5 max-w-[56ch] text-lg text-foam">
              We design and build FRP water slides, aqua play stations and rain dance areas, and take on complete water parks as design only, design and
              build, or turnkey projects.
            </p>
            <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {waterProducts.map((p) => (
                <li key={p.slug}>
                  <Link href={productHref(p)} className="font-semibold text-white underline decoration-cyan decoration-2 underline-offset-4 hover:decoration-white">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact?type=water-park" className="btn btn-primary">
                Plan a water park project
              </Link>
              <Link href={categoryHref("water-park-equipment")} className="btn btn-outline-light">
                See water park equipment
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {mosaic.map((img) =>
              img ? (
                <div key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover" placeholder="blur" blurDataURL={img.blurDataURL} />
                </div>
              ) : null,
            )}
          </div>
        </div>
      </section>

      {/* Manufacturing */}
      <section className="bg-spray" aria-labelledby="works-heading">
        <div className="container-page grid gap-10 py-16 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-square overflow-hidden rounded-[var(--radius-media)]">
            <Image src={workshop.src} alt={workshop.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" placeholder="blur" blurDataURL={workshop.blurDataURL} />
          </div>
          <div>
            <h2 id="works-heading" className="font-wide text-[2rem] leading-tight md:text-[2.75rem]">
              Made at our works in Nagpur
            </h2>
            <p className="mt-5 max-w-[58ch] text-lg text-slate">
              Our premises in Nagpur has its own units for manufacturing, quality checking and warehousing. Sizes, colours and layouts can be adapted for
              each order, and we also take on contract manufacturing.
            </p>
            <dl className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div>
                <dt className="font-bold">Premises</dt>
                <dd className="mt-1 text-slate">20,000 sq ft in Nagpur, with road access to the highway</dd>
              </div>
              <div>
                <dt className="font-bold">Departments</dt>
                <dd className="mt-1 text-slate">Manufacturing, quality checking, warehousing and administration</dd>
              </div>
              <div>
                <dt className="font-bold">Team</dt>
                <dd className="mt-1 text-slate">Architects, designers, quality controllers, R&amp;D staff and a skilled workforce</dd>
              </div>
              <div>
                <dt className="font-bold">Materials across the range</dt>
                <dd className="mt-1 text-slate">FRP, GI and MS steel, cast iron and LLDPE</dd>
              </div>
            </dl>
            <Link href="/manufacturing" className="btn btn-navy mt-9">
              About our manufacturing
            </Link>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="container-page py-16 md:py-24" aria-labelledby="sectors-heading">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="sectors-heading" className="max-w-2xl font-wide text-[2rem] leading-tight md:text-[2.75rem]">
            Who we supply
          </h2>
          <Link href="/clients" className="link font-semibold">
            Clients and industries
          </Link>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-mist bg-mist sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s) => (
            <li key={s.name} className="bg-white p-6">
              <h3 className="text-lg font-extrabold">{s.name}</h3>
              <p className="mt-2 text-slate">{s.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section className="bg-spray" aria-labelledby="process-heading">
        <div className="container-page py-16 md:py-24">
          <h2 id="process-heading" className="max-w-2xl font-wide text-[2rem] leading-tight md:text-[2.75rem]">
            How an order runs
          </h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span aria-hidden className="font-widest tabular text-[2.5rem] font-extrabold leading-none text-cyan-ink">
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
        <VideoFacade id={featuredVideo.id} title={featuredVideo.title} thumbnail={videoThumbnails[featuredVideo.id]} />
        <div>
          <h2 id="video-heading" className="font-wide text-[2rem] leading-tight md:text-[2.5rem]">
            See our work on video
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg text-slate">
            Watch our company video, product videos and 3D walkthroughs of water park designs prepared by our team.
          </p>
          <Link href="/videos" className="btn btn-outline mt-7">
            Watch all videos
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
          <aside className="h-fit rounded-[var(--radius-card)] bg-navy p-7 text-foam md:p-8" aria-label="Contact details">
            <h3 className="text-xl font-extrabold text-white">Prefer to talk?</h3>
            <a href={telHref()} className="mt-3 block font-wide text-2xl font-extrabold text-white tabular hover:underline">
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
            <p className="mt-7 border-t border-white/15 pt-5 text-sm">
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

function CategoryTile({
  category,
  imageSet,
  large,
  wide,
}: {
  category: (typeof categories)[number];
  imageSet: string;
  large?: boolean;
  wide?: boolean;
}) {
  const img = imageSets[imageSet]?.[0];
  const count = productsIn(category.slug).length;
  return (
    <article
      data-lane={category.lane}
      className={`group relative isolate flex overflow-hidden rounded-[var(--radius-media)] bg-navy text-white ${
        large ? "min-h-[26rem] lg:col-span-2 lg:row-span-2 lg:min-h-[36rem]" : wide ? "min-h-[16rem] md:min-h-[14rem]" : "min-h-[17rem]"
      }`}
    >
      {img ? (
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={large ? "(min-width: 1024px) 66vw, 100vw" : wide ? "100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="-z-10 object-cover"
          placeholder="blur"
          blurDataURL={img.blurDataURL}
        />
      ) : null}
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/95 via-navy-deep/45 to-transparent" />
      <div className={`mt-auto w-full p-6 md:p-8 ${wide ? "md:flex md:items-end md:justify-between md:gap-8" : ""}`}>
        <div>
          <span aria-hidden className="lane-bar block h-1.5 w-14 rounded-full" />
          <h3 className={`mt-4 font-wide font-extrabold leading-tight ${large ? "text-[2rem] md:text-[2.6rem]" : "text-[1.6rem]"}`}>
            <Link href={categoryHref(category.slug)} className="after:absolute after:inset-0 after:content-[''] group-hover:underline">
              {category.name}
            </Link>
          </h3>
          <p className={`mt-2 text-foam ${large ? "max-w-[44ch] text-lg" : "max-w-[40ch]"}`}>{category.summary}</p>
        </div>
        <p className={`mt-3 text-sm font-semibold text-white ${wide ? "md:mt-0 md:shrink-0" : ""}`}>{count} products</p>
      </div>
    </article>
  );
}
