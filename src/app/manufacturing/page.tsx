import Image from "next/image";
import Link from "next/link";

import { ClientShowcase } from "@/components/client-section";
import { ArrowIcon } from "@/components/icons";
import { CtaBand, PageIntro, TableScroll } from "@/components/sections";
import { siteImages } from "@/data/images.generated";
import { designRenders } from "@/data/gallery";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Manufacturing in Nagpur: FRP, steel and LLDPE equipment",
  description:
    "L. K. Equipment manufactures playground, water park and outdoor gym equipment in Nagpur, with in-house design, quality checking, custom sizes and contract manufacturing.",
  path: "/manufacturing",
  image: siteImages["workshop-slides"],
});

const units = [
  { name: "Manufacturing", text: "Fabrication and finishing of the equipment." },
  { name: "Quality checking", text: "Checks on finished equipment before it is packed." },
  { name: "Warehousing", text: "Storage for materials and finished equipment." },
  { name: "Administration", text: "Orders, quotations and dispatch." },
];

const materials = [
  {
    name: "FRP (fibre reinforced plastic)",
    uses: "Water slides, slide flumes, seats, panels, figures and water features",
  },
  {
    name: "Galvanised iron and mild steel",
    uses: "Frames for multiplay systems, swings, see-saws, merry-go-rounds and climbers",
  },
  {
    name: "B-class heavy steel pipe",
    uses: "Outdoor gym stations",
  },
  {
    name: "GI pipe",
    uses: "Rain dance frames and sprinkler lines",
  },
  {
    name: "Roto-moulded LLDPE",
    uses: "Slides, panels and roofs on LLDPE multiplay stations",
  },
  {
    name: "Cast iron",
    uses: "Bench side legs",
  },
];

export default function ManufacturingPage() {
  const workshop = siteImages["workshop-slides"];
  const renders = [designRenders[0], designRenders[1], designRenders[3]].filter(Boolean);

  return (
    <>
      <PageIntro
        crumbs={[{ href: "/manufacturing", label: "Manufacturing" }]}
        title="Manufacturing in Nagpur"
        lead="Our equipment is made at our works in Nagpur, on premises of 20,000 sq ft with separate units for manufacturing, quality checking, warehousing and administration."
      />

      <section className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16" aria-labelledby="works-heading">
        <div className="lg:[@media(min-height:44rem)]:sticky lg:[@media(min-height:44rem)]:top-28">
          <div className="parallax reveal-media relative aspect-square overflow-hidden rounded-[var(--radius-media)] bg-spray">
            <Image
              src={workshop.src}
              alt={workshop.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              // On screen as the page opens, and its largest element.
              loading="eager"
              fetchPriority="high"
              placeholder="blur"
              blurDataURL={workshop.blurDataURL}
            />
          </div>
        </div>
        <div>
          <h2 id="works-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
            Our premises
          </h2>
          <p className="mt-5 max-w-[58ch] text-lg text-slate">
            The premises is divided into four units, each with its own job. It is connected to the highway, which helps us dispatch equipment on
            schedule by road or by cargo.
          </p>
          <ul className="reveal-group mt-8 grid gap-4 sm:grid-cols-2">
            {units.map((u) => (
              <li key={u.name} className="rounded-[var(--radius-card)] border border-mist bg-white p-5 shadow-[var(--shadow-card)]">
                <h3 className="font-extrabold">{u.name}</h3>
                <p className="mt-1 text-slate">{u.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <h3 className="font-bold">{site.works.label}</h3>
            <address className="mt-1 not-italic text-slate">
              {site.works.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
        </div>
      </section>

      <section className="bg-spray" aria-labelledby="materials-heading">
        <div className="container-page py-16 md:py-20">
          <h2 id="materials-heading" className="max-w-2xl font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
            Materials we work with
          </h2>
          <p className="mt-4 max-w-[60ch] text-lg text-slate">
            Each product page lists the materials of that item. Across the range, these are the main ones.
          </p>
          <TableScroll label="Materials used across the L. K. Equipment range" className="reveal mt-10 bg-white shadow-[var(--shadow-card)]">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Materials used across the L. K. Equipment range</caption>
              <thead className="border-b border-mist">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Material
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Used for
                  </th>
                </tr>
              </thead>
              <tbody>
                {materials.map((m) => (
                  <tr key={m.name} className="border-t border-mist align-top first:border-t-0">
                    <th scope="row" className="w-[40%] px-4 py-3.5 font-semibold sm:px-5">
                      {m.name}
                    </th>
                    <td className="px-4 py-3.5 text-slate sm:px-5">{m.uses}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableScroll>
        </div>
      </section>

      <section className="container-page py-16 md:py-24" aria-labelledby="design-heading">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <h2 id="design-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
              Design before fabrication
            </h2>
            <p className="mt-5 max-w-[56ch] text-lg text-slate">
              Our team includes architects, designers and R&amp;D staff. For water parks and larger play areas they prepare layouts, drawings and 3D
              renders, so you can review the design before fabrication starts.
            </p>
          </div>
          <p className="text-slate lg:text-right">
            <Link href="/projects#design-renders" className="link font-semibold">
              More design renders
            </Link>
            <span aria-hidden className="mx-3">
              /
            </span>
            <Link href="/videos#design-walkthroughs" className="link font-semibold">
              3D walkthrough videos
            </Link>
          </p>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {renders.map((r) => (
            <li key={r.src}>
              <div className="reveal-media relative aspect-video overflow-hidden rounded-[var(--radius-card)] bg-spray [--reveal-radius:var(--radius-card)]">
                <Image src={r.src} alt={r.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" placeholder="blur" blurDataURL={r.blurDataURL} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate">Design renders and a layout drawing prepared by our team. They are designs, not photographs of finished sites.</p>
      </section>

      <section className="border-t border-mist" aria-label="Custom work, packing and support">
        <div className="container-page grid gap-12 py-16 md:grid-cols-2 md:py-20 md:gap-16">
          <div>
            <h2 className="font-wide text-[1.6rem] leading-tight md:text-[2rem]">Custom and contract manufacturing</h2>
            <p className="mt-4 max-w-[54ch] text-lg text-slate">
              Sizes, colours and layouts can be adapted for each order. We also manufacture equipment to a design and specification that you
              supply.
            </p>
            <Link href="/contact?type=manufacturing-partnership" className="btn btn-navy mt-7">
              Discuss contract manufacturing
              <ArrowIcon />
            </Link>
          </div>
          <div>
            <h2 className="font-wide text-[1.6rem] leading-tight md:text-[2rem]">Packing, dispatch and support</h2>
            <p className="mt-4 max-w-[54ch] text-lg text-slate">
              Packing is chosen to suit each item and the journey, and equipment is sent by road or by cargo. Our team supports installation on site,
              and after-sales support continues once the equipment is in use.
            </p>
            <Link href="/request-a-quote" className="btn btn-outline mt-7">
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <ClientShowcase />

      <CtaBand />
    </>
  );
}
