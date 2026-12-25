import Link from "next/link";

import { ClientCards } from "@/components/client-showcase";
import { CtaBand, PageIntro } from "@/components/sections";
import { categoryHref, getCategory } from "@/data/catalogue";
import { clientGroups, sectors, showcaseClients } from "@/data/clients";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Clients: schools, municipal parks, resorts and townships",
  description:
    "L. K. Equipment supplies schools, municipal bodies, defence campuses, PSU townships, resorts and housing projects across India with play and water park equipment.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageIntro
        crumbs={[{ href: "/clients", label: "Clients and industries" }]}
        title="Clients and industries"
        lead="We supply schools, government departments and local bodies, defence and police campuses, public sector townships, resorts and housing projects across India."
      />

      <section className="container-page py-16 md:py-20" aria-labelledby="industries-heading">
        <h2 id="industries-heading" className="max-w-2xl font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
          Industries we serve
        </h2>
        <ul className="reveal-group mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((s) => (
            <li key={s.name} className="flex flex-col rounded-[var(--radius-card)] border border-mist bg-white p-6 shadow-[var(--shadow-card)]">
              <h3 className="text-lg font-extrabold">{s.name}</h3>
              <p className="mt-2 text-slate">{s.detail}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5" aria-label={`Product ranges for ${s.name.toLowerCase()}`}>
                {s.categories.map((slug) => {
                  const c = getCategory(slug);
                  return c ? (
                    <li key={slug} data-lane={c.lane}>
                      <Link
                        href={categoryHref(slug)}
                        className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#768da0] px-3 py-1.5 text-sm font-semibold transition-colors hover:border-navy hover:bg-spray"
                      >
                        <span aria-hidden className="lane-bar h-2.5 w-2.5 rounded-full" />
                        {c.shortName}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-spray" aria-labelledby="clients-heading">
        <div className="container-page py-16 md:py-20">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 id="clients-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
              Organisations we have supplied
            </h2>
            <p className="max-w-[60ch] text-slate">
              These organisations are named as customers in our company profile. Names and logos belong to their owners, are shown for information only
              and do not imply an endorsement or partnership.
            </p>
          </div>
          <ul className="client-grid mt-10" aria-label="Customers shown in our company profile">
            <ClientCards clients={showcaseClients} />
          </ul>
          <p className="mt-14 text-lg font-extrabold">All organisations, by sector</p>
          <div className="mt-6 columns-1 gap-5 md:columns-2 lg:columns-3">
            {clientGroups.map((g) => (
              <section key={g.sector} className="mb-5 break-inside-avoid rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]" aria-labelledby={`group-${slugify(g.sector)}`}>
                <h3 id={`group-${slugify(g.sector)}`} className="text-lg font-extrabold">
                  {g.sector}
                </h3>
                <p className="text-sm text-slate">{g.note}</p>
                <ul className="mt-4 space-y-1.5">
                  {g.names.map((n) => (
                    <li key={n} className="border-t border-mist pt-1.5 first:border-t-0 first:pt-0">
                      {n}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
