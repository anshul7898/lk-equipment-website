import { ClientShowcase } from "@/components/client-section";
import Link from "next/link";
import { Suspense } from "react";

import { WhatsAppIcon } from "@/components/contact-actions";
import { ContactFormFromParams, EnquiryForm } from "@/components/enquiry-form";
import { LaneStripe } from "@/components/hero-lanes";
import { ArrowIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { MapEmbed } from "@/components/map-embed";
import { PageIntro, mapsDirectionsHref } from "@/components/sections";
import { PhoneIcon } from "@/components/site-header";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact us: playground equipment manufacturer in Nagpur",
  description:
    "Call L. K. Equipment, Nagpur, or send an enquiry for water park, playground and outdoor gym equipment. Office at Rajat Hills, Amravati Road, Nagpur 440033.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsapp = whatsappHref("Hello L. K. Equipment, I would like to discuss a requirement.");
  const leader = site.leadership[0];

  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <PageIntro
        crumbs={[{ href: "/contact", label: "Contact us" }]}
        title="Contact us"
        lead="Call us or send an enquiry. Tell us about the site, the people who will use it and the equipment you have in mind, and we will reply with suggestions and a quotation."
      />

      <section className="container-page grid grid-cols-1 gap-12 py-16 md:py-20 lg:grid-cols-[1fr_1.6fr] lg:items-start lg:gap-14">
        <div className="space-y-9">
          <div className="relative isolate overflow-hidden rounded-[var(--radius-media)] bg-navy p-7 text-foam shadow-[var(--shadow-lift)] md:p-8">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_70%_at_100%_0%,rgb(11_90_143/0.7),transparent_70%)]" />
            <LaneStripe className="mb-6 h-1.5 w-16 overflow-hidden rounded-full" />
            <h2 className="text-xl font-extrabold text-white">Call us</h2>
            <a href={telHref()} className="mt-2 inline-flex items-center gap-3 whitespace-nowrap text-[1.3rem] font-extrabold min-[400px]:text-[1.5rem] sm:text-[1.7rem] leading-tight text-white tabular hover:underline">
              <PhoneIcon className="h-6 w-6 shrink-0 text-cyan" />
              {site.phone.display}
            </a>
            <p className="mt-2">
              Contact person: {leader.name}, {leader.role}
            </p>
          </div>

          {whatsapp || site.email ? (
            <div className="space-y-3">
              {whatsapp ? (
                <a href={whatsapp} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : null}
              {site.email ? (
                <p>
                  <span className="font-bold">Email: </span>
                  <a href={`mailto:${site.email}`} className="link">
                    {site.email}
                  </a>
                </p>
              ) : null}
            </div>
          ) : null}

          <div>
            <h2 className="text-xl font-extrabold">{site.office.label}</h2>
            <address className="mt-2 not-italic text-slate">
              <span className="block">{site.name}</span>
              {site.office.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a href={mapsDirectionsHref()} className="group mt-2 inline-flex items-center gap-2 font-bold text-cyan-ink hover:underline" target="_blank" rel="noopener noreferrer">
              Get directions<span className="sr-only"> on Google Maps (opens in a new tab)</span>
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>

          <div>
            <h2 className="text-xl font-extrabold">{site.works.label}</h2>
            <address className="mt-2 not-italic text-slate">
              {site.works.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>

          <div>
            <h2 className="text-xl font-extrabold">Business details</h2>
            <dl className="mt-2 grid grid-cols-[6rem_minmax(0,1fr)] gap-y-1 text-slate">
              <dt className="font-semibold">GSTIN</dt>
              <dd className="tabular wrap-anywhere">{site.gstin}</dd>
              <dt className="font-semibold">Firm</dt>
              <dd>{site.legalForm}</dd>
            </dl>
          </div>
        </div>

        <div id="enquiry" className="scroll-mt-24 rounded-[var(--radius-media)] border border-mist bg-white p-5 shadow-[var(--shadow-lift)] sm:p-7 md:p-10">
          <h2 className="font-wide text-[1.9rem] leading-tight md:text-[2.4rem]">Send an enquiry</h2>
          <p className="mb-8 mt-3 max-w-[58ch] text-lg text-slate">
            For a quotation on a specific product, use the{" "}
            <Link href="/request-a-quote" className="link">
              quotation form
            </Link>{" "}
            instead.
          </p>
          <Suspense fallback={<EnquiryForm kind="general" phone={site.phone} />}>
            <ContactFormFromParams phone={site.phone} />
          </Suspense>
        </div>
      </section>

      <section className="border-t border-mist bg-spray" aria-labelledby="map-heading">
        <div className="container-page py-14 md:py-16">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 id="map-heading" className="font-wide text-[1.6rem] leading-tight md:text-[2rem]">
              Find our office
            </h2>
            <a href={mapsDirectionsHref()} className="link inline-block py-1 font-semibold" target="_blank" rel="noopener noreferrer">
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <MapEmbed />
        </div>
      </section>
      <ClientShowcase />
    </>
  );
}
