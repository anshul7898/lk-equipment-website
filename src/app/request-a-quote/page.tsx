import { ClientShowcase } from "@/components/client-section";
import Link from "next/link";
import { Suspense } from "react";

import { EnquiryForm, QuoteFormFromParams } from "@/components/enquiry-form";
import { LaneStripe } from "@/components/hero-lanes";
import { PageIntro } from "@/components/sections";
import { productOptions } from "@/data/catalogue";
import { pageMetadata } from "@/lib/seo";
import { site, telHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Request a quote for playground and water park equipment",
  description:
    "Request a quotation from L. K. Equipment, Nagpur, for FRP water slides, multiplay systems, swings, see-saws, outdoor gym equipment, park benches or a rain dance setup.",
  path: "/request-a-quote",
});

const helpful = [
  "The product and how many you need",
  "The city where it will be installed",
  "The size of the site, if you know it",
  "Who will use it, for example the age group of the children",
  "Any size, colour or material you need",
  "When you need the equipment",
];

export default function RequestAQuotePage() {
  const options = productOptions();

  return (
    <>
      <PageIntro
        crumbs={[{ href: "/request-a-quote", label: "Request a quote" }]}
        title="Request a quote"
        lead="Choose the product, tell us how many you need and where they will be installed. We will reply with a quotation and the specifications."
      />

      <section className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-[1.6fr_1fr] lg:items-start lg:gap-14">
        <div className="rounded-[var(--radius-media)] border border-mist bg-white p-5 shadow-[var(--shadow-lift)] sm:p-7 md:p-10">
          <h2 className="sr-only">Quotation request form</h2>
          <Suspense fallback={<EnquiryForm kind="product" productOptions={options} phone={site.phone} />}>
            <QuoteFormFromParams productOptions={options} phone={site.phone} />
          </Suspense>
        </div>

        <aside className="h-fit space-y-6 lg:[@media(min-height:44rem)]:sticky lg:[@media(min-height:44rem)]:top-28" aria-labelledby="helpful-heading">
          <div className="rounded-[var(--radius-card)] border border-mist bg-white p-6 shadow-[var(--shadow-card)] md:p-7">
            <h2 id="helpful-heading" className="text-xl font-extrabold">
              What helps us quote
            </h2>
            <ul className="mt-4 space-y-2.5">
              {helpful.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-ink" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-slate">
              Prices depend on size, materials, quantity and delivery location, so each order is quoted separately.
            </p>
          </div>

          <div className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-navy p-6 text-foam shadow-[var(--shadow-lift)] md:p-7">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_70%_at_100%_0%,rgb(11_90_143/0.7),transparent_70%)]" />
            <LaneStripe className="mb-5 h-1.5 w-14 overflow-hidden rounded-full" />
            <h2 className="text-xl font-extrabold text-white">Prefer to talk?</h2>
            <a href={telHref()} className="mt-2 block whitespace-nowrap text-[1.3rem] font-extrabold min-[400px]:text-[1.5rem] sm:text-[1.6rem] leading-tight text-white tabular hover:underline">
              {site.phone.display}
            </a>
            <p className="mt-5 border-t border-[#ffffff26] pt-5">
              Planning a whole water park or playground?{" "}
              <Link href="/contact#enquiry" className="link-light">
                Send a project enquiry
              </Link>
              .
            </p>
          </div>
        </aside>
      </section>
      <ClientShowcase />
    </>
  );
}
