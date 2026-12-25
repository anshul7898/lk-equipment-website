import Image from "next/image";
import Link from "next/link";

import { ClientShowcase } from "@/components/client-section";
import { ArrowIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { LaneStripe } from "@/components/hero-lanes";
import { CtaBand, PageIntro } from "@/components/sections";
import { categories, categoryHref } from "@/data/catalogue";
import { imageSets, siteImages } from "@/data/images.generated";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About us: play and water park equipment maker, Nagpur",
  description:
    "L. K. Equipment, established in Nagpur in 2008, manufactures and supplies water park, playground and outdoor gym equipment and park furniture across India.",
  path: "/about",
  image: siteImages.office,
});

const leader = site.leadership[0];

const facts = [
  { label: "Established", value: `${site.founded}, in Nagpur` },
  { label: "Legal status", value: site.legalForm },
  { label: leader.role, value: leader.name },
  { label: "Nature of business", value: "Manufacturer and supplier" },
  { label: "Team", value: "26 to 50 people" },
  { label: "Premises", value: "20,000 sq ft, Nagpur" },
  { label: "GSTIN", value: site.gstin },
];

const offers = [
  {
    title: "One supplier for the whole site",
    text: "Water park equipment, playground equipment, outdoor gym stations, park benches and amenities such as dustbins, gazebos and FRP toilets, so a park, school or resort can order everything together.",
  },
  {
    title: "Customised equipment",
    text: "Sizes, colours, layouts and specifications are agreed with you before manufacturing starts.",
  },
  {
    title: "Design service",
    text: "Our designers plan play areas and prepare drawings and 3D renders for water park projects.",
  },
  {
    title: "Contract manufacturing",
    text: "We also manufacture equipment to a design and specification you supply.",
  },
  {
    title: "Onsite support",
    text: "Our team supports installation when the equipment reaches your site.",
  },
  {
    title: "After-sales support",
    text: "We stay available for service and support after handover.",
  },
];

export default function AboutPage() {
  const office = siteImages.office;

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <PageIntro
        crumbs={[{ href: "/about", label: "About us" }]}
        title="About L. K. Equipment"
        lead="We manufacture and supply equipment for children's playgrounds, water parks, open-air gyms and public seating, from our base in Nagpur, Maharashtra."
        image={imageSets["children-park-multiplay-station"]?.[0]}
      />

      <section className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16" aria-labelledby="story-heading">
        <div>
          <h2 id="story-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
            Who we are
          </h2>
          <div className="prose-lk mt-6 text-lg">
            <p>
              L. K. Equipment was established in Nagpur in {site.founded}. We make and supply slides, swings, see-saws, merry-go-rounds, climbers and
              multiplay systems for playgrounds; FRP water slides, aqua play stations and rain dance setups for water parks; outdoor gym stations; and
              benches, dustbins, gazebos, FRP cabins and mobile toilet vans for parks and public places.
            </p>
            <p>
              Orders range from a single slide for a play school to complete play areas and water parks. Each one is planned around the site and the
              people who will use it, and we agree sizes, colours and specifications with you before manufacturing starts.
            </p>
            <p>
              Our customers include schools, municipal bodies and government departments, defence and police campuses, industrial townships, resorts and
              housing projects across India. <Link href="/clients">See the sectors we supply</Link>.
            </p>
            <p>
              Our printed catalogue lists who we supply: the government and public sector, private and corporate organisations, NGOs, hotels and
              resorts, water parks, builders&rsquo; townships, and public and international schools. It sums up how we work in one line: safety first,
              always in our mind.
            </p>
          </div>
        </div>
        <aside aria-labelledby="facts-heading" className="reveal h-fit overflow-hidden rounded-[var(--radius-card)] border border-mist bg-white shadow-[var(--shadow-card)]">
          <LaneStripe className="h-1.5" />
          <h2 id="facts-heading" className="no-reveal border-b border-mist px-6 py-4 text-xl font-extrabold">
            Company facts
          </h2>
          <dl className="divide-y divide-mist">
            {facts.map((f) => (
              <div key={f.label} className="grid gap-1 px-6 py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="font-semibold text-slate">{f.label}</dt>
                <dd className="tabular font-semibold wrap-anywhere">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <figure className="container-page">
        {/* Framed at the photo's own proportions (1600 x 738) with no parallax zoom, so the whole office front shows. */}
        <div className="reveal-media relative overflow-hidden rounded-[var(--radius-media)] bg-spray" style={{ aspectRatio: `${office.width} / ${office.height}` }}>
          <Image
            src={office.src}
            alt={office.alt}
            fill
            sizes="(min-width: 1248px) 1184px, 100vw"
            className="object-cover"
            placeholder="blur"
            blurDataURL={office.blurDataURL}
          />
        </div>
        <figcaption className="mt-3 text-slate">Our office at Rajat Hills, Amravati Road, Nagpur.</figcaption>
      </figure>

      <section className="container-page py-16 md:py-24" aria-labelledby="offer-heading">
        <h2 id="offer-heading" className="max-w-2xl font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
          What we offer
        </h2>
        <ul className="reveal-group mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((o) => (
            <li key={o.title} className="border-t-2 border-navy pt-5">
              <h3 className="text-lg font-extrabold">{o.title}</h3>
              <p className="mt-2 text-slate">{o.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-spray" aria-labelledby="team-heading">
        <div className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="team-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
              Our team
            </h2>
            <p className="mt-5 max-w-[58ch] text-lg text-slate">
              The firm is led by {leader.name}, {leader.role}. Our team includes architects, designers, quality controllers and R&amp;D staff, with
              skilled and semi-skilled workers at our works.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/manufacturing" className="btn btn-navy">
                How we manufacture
                <ArrowIcon />
              </Link>
              <Link href="/quality" className="btn btn-outline">
                Our quality checks
              </Link>
            </div>
          </div>
          <div>
            <h2 className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">Our product ranges</h2>
            <ul className="reveal-group mt-6 divide-y divide-mist border-y border-mist">
              {categories.map((c) => (
                <li key={c.slug} data-lane={c.lane} className="group relative flex items-center gap-4 py-4">
                  <span aria-hidden className="lane-bar h-8 w-1.5 shrink-0 rounded-full transition-[height] duration-300 ease-out-expo group-hover:h-12" />
                  <div className="min-w-0 flex-1">
                    <Link href={categoryHref(c.slug)} className="text-lg font-extrabold after:absolute after:inset-0 after:content-[''] group-hover:underline">
                      {c.name}
                    </Link>
                    <p className="text-slate">{c.summary}</p>
                  </div>
                  <ArrowIcon className="h-5 w-5 shrink-0 text-cyan-ink" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ClientShowcase />

      <CtaBand />
    </>
  );
}
