import Link from "next/link";

import { ClientMarquee } from "@/components/client-marquee";
import { ClientCards } from "@/components/client-showcase";
import { ArrowIcon } from "@/components/icons";
import { showcaseClients } from "@/data/clients";

/**
 * "Trusted by leading organisations": the customers from the company profile
 * as a moving row of logo cards on a white band, with the no-endorsement note
 * and a link to the clients page. Used once per page, just before the closing
 * call to action, on pages where buyers weigh up the company (home, about,
 * manufacturing, projects and the product ranges). The clients page shows the
 * same cards as a static grid instead.
 */
export function ClientShowcase({
  lead = "Public sector companies, industry, schools and leisure operators named as customers in our company profile.",
}: {
  lead?: string;
}) {
  return (
    <section className="border-t border-mist bg-white" aria-labelledby="customers-heading">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="customers-heading" className="max-w-2xl font-wide text-[2rem] leading-tight md:text-[2.75rem]">
            Trusted by leading organisations
          </h2>
          <p className="max-w-[56ch] text-slate">{lead}</p>
        </div>
        <div className="mt-10">
          <ClientMarquee count={showcaseClients.length}>
            <ClientCards clients={showcaseClients} />
          </ClientMarquee>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-mist pt-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-[70ch] text-sm text-slate">
            Names and logos belong to their owners and are shown only to identify our customers. They do not imply an endorsement or partnership.
          </p>
          <Link href="/clients" className="group inline-flex shrink-0 items-center gap-2 font-bold text-cyan-ink hover:underline">
            All clients
            <ArrowIcon className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
