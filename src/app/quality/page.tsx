import { ClientShowcase } from "@/components/client-section";
import { cacheLife } from "next/cache";
import Link from "next/link";

import { ArrowIcon } from "@/components/icons";
import { CtaBand, PageIntro } from "@/components/sections";
import { certifications } from "@/data/certifications";
import { imageSets } from "@/data/images.generated";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quality checks for play and water park equipment",
  description:
    "How L. K. Equipment checks playground, water park and outdoor gym equipment for durability, safe usage, strength and comfort, and the finishes used across the range.",
  path: "/quality",
});

const checks = [
  { name: "Durability", text: "Whether the equipment will stand up to regular use outdoors." },
  { name: "Safe usage", text: "Whether the equipment is safe to use for the people it is made for." },
  { name: "Strength", text: "Whether frames, seats and fixings carry the loads they are meant to carry." },
  { name: "Comfort level", text: "Whether seats, handles, steps and grips are comfortable to use." },
];

const finishes = [
  { name: "Gelcoat", where: "FRP surfaces such as the mushroom waterfall umbrella" },
  { name: "Epoxy paint", where: "Steel frames of swings, merry-go-rounds, climbers and outdoor gym stations" },
  { name: "Powder coat", where: "Climbers, merry-go-round bases and outdoor gym stations" },
  { name: "Zinc plating", where: "Outdoor gym stations" },
  { name: "Galvanising", where: "GI frames of multiplay systems and swings" },
];

const steps = [
  { title: "Specification", text: "Sizes, materials, colours and quantities are agreed with you and set out in the quotation." },
  { title: "Manufacture and checking", text: "Equipment is made at our works and checked by our quality team before packing." },
  { title: "Packing and dispatch", text: "Packing is chosen to suit each item and the journey, by road or by cargo." },
  { title: "Installation and support", text: "Our team supports installation on site, and after-sales support continues after handover." },
];

/** Certificates still within their validity period, re-checked about once a day. */
async function currentCertifications() {
  "use cache";
  cacheLife("days");
  const today = new Date().toISOString().slice(0, 10);
  return certifications.filter((c) => c.validFrom <= today && today <= c.validUntil);
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function QualityPage() {
  const certs = await currentCertifications();

  return (
    <>
      <PageIntro
        crumbs={[{ href: "/quality", label: "Quality" }]}
        title="Quality"
        lead="Our quality team checks equipment before it leaves our works, and the materials, sizes and finishes of every order are agreed with you first."
        image={imageSets["park-gym-setup"]?.[0]}
      />

      <section className="container-page py-16 md:py-20" aria-labelledby="checks-heading">
        <h2 id="checks-heading" className="max-w-2xl font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
          What we check
        </h2>
        <p className="mt-4 max-w-[60ch] text-lg text-slate">
          Products are checked in the quality checking unit at our works on four parameters.
        </p>
        <ul className="reveal-group mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {checks.map((c) => (
            <li key={c.name} className="rounded-[var(--radius-card)] border border-mist bg-white p-6 shadow-[var(--shadow-card)]">
              <span aria-hidden className="block h-1.5 w-10 rounded-full bg-cyan" />
              <h3 className="mt-4 font-wide text-xl font-extrabold">{c.name}</h3>
              <p className="mt-2 text-slate">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-spray" aria-labelledby="finishes-heading">
        <div className="container-page grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 id="finishes-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
              Materials and finishes
            </h2>
            <p className="mt-5 max-w-[52ch] text-lg text-slate">
              Each product page lists the materials and finish of that item. If your site or tender needs a particular material or finish, tell us in
              your enquiry.
            </p>
            <Link href="/manufacturing#materials-heading" className="group mt-5 inline-flex items-center gap-2 font-bold text-cyan-ink hover:underline">
              Materials we work with
              <ArrowIcon className="h-4 w-4" />
            </Link>
          </div>
          <dl className="reveal divide-y divide-mist overflow-hidden rounded-[var(--radius-card)] border border-mist bg-white shadow-[var(--shadow-card)]">
            {finishes.map((f) => (
              <div key={f.name} className="grid gap-1 px-5 py-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <dt className="font-extrabold">{f.name}</dt>
                <dd className="text-slate">{f.where}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page py-16 md:py-24" aria-labelledby="order-heading">
        <h2 id="order-heading" className="max-w-2xl font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
          Quality through the order
        </h2>
        <div aria-hidden className="mt-10 hidden h-1 overflow-hidden rounded-full bg-mist lg:block">
          <div className="progress-line h-full w-full bg-[linear-gradient(90deg,var(--color-cyan),var(--color-yellow),var(--color-red),var(--color-green))]" />
        </div>
        <ol className="reveal-group mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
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
      </section>

      {certs.length > 0 ? (
        <section className="border-t border-mist" aria-labelledby="certificates-heading">
          <div className="container-page py-16 md:py-20">
            <h2 id="certificates-heading" className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">
              Certificates
            </h2>
            <ul className="reveal-group mt-8 grid gap-5 md:grid-cols-2">
              {certs.map((c) => (
                <li key={c.number} className="rounded-[var(--radius-card)] border border-mist bg-white p-6 shadow-[var(--shadow-card)]">
                  <h3 className="text-xl font-extrabold">{c.name}</h3>
                  {c.scope ? <p className="mt-2 text-slate">{c.scope}</p> : null}
                  <dl className="mt-4 grid grid-cols-[8rem_1fr] gap-x-4 gap-y-1.5">
                    <dt className="font-semibold text-slate">Issued by</dt>
                    <dd>{c.issuer}</dd>
                    <dt className="font-semibold text-slate">Certificate</dt>
                    <dd className="tabular">{c.number}</dd>
                    <dt className="font-semibold text-slate">Valid until</dt>
                    <dd className="tabular">{formatDate(c.validUntil)}</dd>
                  </dl>
                  {c.file ? (
                    <a href={c.file} className="link mt-4 inline-block font-semibold">
                      View the certificate
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="bg-spray" aria-labelledby="tender-heading">
        <div className="container-page grid gap-6 py-14 md:grid-cols-[1.5fr_1fr] md:items-center md:py-16">
          <div>
            <h2 id="tender-heading" className="font-wide text-[1.6rem] leading-tight md:text-[2rem]">
              Buying for a tender or a large order?
            </h2>
            <p className="mt-3 max-w-[60ch] text-lg text-slate">
              Send us the specification, standards and documents your tender asks for, and we will tell you what we can supply against each one.
            </p>
          </div>
          <div className="md:text-right">
            <Link href="/contact?type=bulk-order" className="btn btn-navy">
              Send a tender enquiry
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      <ClientShowcase />
      <CtaBand />
    </>
  );
}
