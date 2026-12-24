import Link from "next/link";
import type { ReactNode } from "react";

import type { Spec, VariantTable } from "@/data/catalogue";
import { site, telHref } from "@/lib/site";

import { Breadcrumbs, type Crumb } from "./breadcrumbs";

export function PageIntro({
  crumbs,
  title,
  lead,
  lane,
  children,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: string;
  lane?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-spray" data-lane={lane}>
      <div className="container-page pb-12 pt-7 md:pb-16 md:pt-9">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 flex gap-5 md:mt-10">
          {lane ? <span aria-hidden className="lane-bar w-2 shrink-0 rounded-full" /> : null}
          <div className="min-w-0">
            <h1 className="font-wide text-[2.15rem] leading-[1.06] sm:text-[2.6rem] md:text-[3rem] lg:text-[3.5rem]">{title}</h1>
            {lead ? <p className="mt-5 max-w-[62ch] text-lg text-slate">{lead}</p> : null}
            {children}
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
    <section className="bg-navy text-white">
      <div className="container-page grid gap-8 py-14 md:grid-cols-[1.5fr_1fr] md:items-center md:py-16">
        <div>
          <h2 className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">{title}</h2>
          <p className="mt-4 max-w-[58ch] text-lg text-foam">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Link href={primary.href} className="btn btn-primary">
            {primary.label}
          </Link>
          <a href={telHref()} className="btn btn-outline-light tabular">
            Call {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}

export function SpecTable({ specs, caption }: { specs: Spec[]; caption: string }) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {specs.map((s) => (
          <tr key={s.label} className="border-b border-mist align-top">
            <th scope="row" className="w-[42%] py-3 pr-4 font-semibold text-slate">
              {s.label}
            </th>
            <td className="tabular py-3">{s.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function VariantsTable({ table }: { table: VariantTable }) {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-card)] border border-mist">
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
    </div>
  );
}

export function mapsDirectionsHref() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.office.mapQuery)}`;
}

export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-[var(--radius-media)] border border-mist bg-spray">
      <iframe
        title="Map showing the L. K. Equipment office on Amravati Road, Nagpur"
        src={`https://www.google.com/maps?q=${encodeURIComponent(site.office.mapQuery)}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-[340px] w-full md:h-[420px]"
      />
    </div>
  );
}
