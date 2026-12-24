import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import type { Spec, VariantTable } from "@/data/catalogue";
import type { ImageAsset } from "@/data/images.generated";
import { site, telHref } from "@/lib/site";

import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { LanePaths } from "./hero-lanes";
import { ArrowIcon } from "./icons";

export function PageIntro({
  crumbs,
  title,
  lead,
  lane,
  image,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  lane?: string;
  /** Photo shown faded into the right side on large screens. Decorative. */
  image?: ImageAsset;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-abyss text-white" data-lane={lane}>
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_70%_90%_at_88%_0%,rgb(11_90_143/0.6),transparent_70%),linear-gradient(180deg,var(--color-navy-deep),var(--color-abyss))]"
      />
      {image ? (
        <div aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 [mask-image:linear-gradient(to_right,transparent,black_55%)] lg:block">
          <Image src={image.src} alt="" fill sizes="50vw" className="photo-in object-cover opacity-60" placeholder="blur" blurDataURL={image.blurDataURL} />
          <span className="absolute inset-0 bg-gradient-to-t from-abyss/70 via-transparent to-abyss/30" />
        </div>
      ) : null}
      <div className="container-page pb-14 pt-7 md:pb-20 md:pt-9">
        <Breadcrumbs items={crumbs} tone="light" />
        <div className="mt-10 flex gap-5 md:mt-14">
          {lane ? <span aria-hidden className="lane-bar intro-in w-2 shrink-0 rounded-full" /> : null}
          <div className="min-w-0 max-w-[42rem]">
            <h1 className="intro-in font-widest text-[clamp(2.15rem,3.4vw+1rem,3.9rem)] leading-[1.02]">{title}</h1>
            {lead ? (
              <p className="intro-in mt-5 max-w-[60ch] text-lg text-foam" style={{ "--step": 1 } as CSSProperties}>
                {lead}
              </p>
            ) : null}
            {children ? (
              <div className="intro-in" style={{ "--step": 2 } as CSSProperties}>
                {children}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Tell us what you are planning",
  text = "Share the site size, the users and the equipment you have in mind. We will reply with suggestions and a quotation.",
  primary = { href: "/request-a-quote", label: "Request a quote" },
}: {
  title?: string;
  text?: string;
  primary?: { href: string; label: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div aria-hidden className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_60%_120%_at_100%_100%,rgb(11_90_143/0.7),transparent_70%)]" />
      <LanePaths className="absolute inset-y-0 right-0 -z-10 hidden h-full w-[42%] md:block" />
      <div className="container-page py-16 md:py-24">
        <div className="max-w-[40rem] md:max-w-[54%]">
          <h2 className="font-widest text-[clamp(1.9rem,2.6vw+1rem,3.1rem)] leading-[1.04]">{title}</h2>
          <p className="mt-5 max-w-[56ch] text-lg text-foam">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={primary.href} className="btn btn-primary">
              {primary.label}
              <ArrowIcon />
            </Link>
            <a href={telHref()} className="btn btn-outline-light tabular">
              Call {site.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Box for a data table. When the table is wider than the screen (narrow phones,
 * large text) it scrolls sideways inside this box instead of the whole page
 * (WCAG 1.4.10 allows this for tables). The box takes keyboard focus so it can
 * be scrolled with the arrow keys too (WCAG 2.1.1).
 */
export function TableScroll({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className={`overflow-x-auto rounded-[var(--radius-card)] border border-mist ${className}`}>
      {children}
    </div>
  );
}

export function SpecTable({ specs, caption }: { specs: Spec[]; caption: string }) {
  return (
    <TableScroll label={caption}>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <tbody>
          {specs.map((s) => (
            <tr key={s.label} className="border-t border-mist align-top first:border-t-0 even:bg-spray/60">
              <th scope="row" className="w-[42%] px-4 py-3.5 font-semibold text-slate sm:px-5">
                {s.label}
              </th>
              <td className="tabular px-4 py-3.5 font-semibold sm:px-5">{s.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </TableScroll>
  );
}

export function VariantsTable({ table }: { table: VariantTable }) {
  return (
    <div>
      <TableScroll label={table.caption}>
        <table className="w-full min-w-[34rem] border-collapse text-left">
          <caption className="sr-only">{table.caption}</caption>
          <thead className="bg-spray">
            <tr>
              {table.columns.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 font-bold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row[0]} className="border-t border-mist align-top">
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row" className="px-4 py-3 font-semibold">
                      {cell}
                    </th>
                  ) : (
                    <td key={i} className="tabular px-4 py-3">
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </TableScroll>
      <p className="mt-2 text-sm text-slate md:hidden">Scroll the table sideways to see every column.</p>
    </div>
  );
}

export function mapsDirectionsHref() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.office.mapQuery)}`;
}

/**
 * Embedded Google map. It is left out of the Tab order: once focus enters the
 * cross-origin frame this page cannot show where it is, and the map's own
 * controls add a dozen stops. Keyboard users get the same map through the
 * "Open in Google Maps" link placed just before it; screen readers can still
 * read into the frame.
 */
export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-[var(--radius-media)] border border-mist bg-spray shadow-[var(--shadow-card)]">
      <iframe
        title="Map showing the L. K. Equipment office on Amravati Road, Nagpur"
        src={`https://www.google.com/maps?q=${encodeURIComponent(site.office.mapQuery)}&output=embed`}
        tabIndex={-1}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[340px] w-full md:h-[420px]"
      />
    </div>
  );
}
