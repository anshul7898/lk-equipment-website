import { cacheLife } from "next/cache";
import Link from "next/link";

import { categories, categoryHref } from "@/data/catalogue";
import { companyLinks, primaryLinks } from "@/lib/navigation";
import { site, telHref } from "@/lib/site";

import { Logo } from "./logo";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer className="bg-navy-deep text-foam">
      <div aria-hidden className="flex h-2">
        <span className="flex-1 bg-cyan" />
        <span className="flex-1 bg-yellow" />
        <span className="flex-1 bg-red" />
        <span className="flex-1 bg-green" />
      </div>
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-4 max-w-sm">{site.tagline}.</p>
          <address className="mt-5 not-italic">
            {site.office.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <p className="mt-4 text-sm">GSTIN {site.gstin}</p>
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Products</h2>
          <ul className="mt-4 space-y-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={categoryHref(c.slug)} className="hover:text-white hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="hover:text-white hover:underline">
                All products
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Company</h2>
          <ul className="mt-4 space-y-2">
            {[...companyLinks, ...primaryLinks].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold text-white">Talk to us</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a href={telHref()} className="font-bold text-white tabular hover:underline">
                {site.phone.display}
              </a>
            </li>
            {site.email ? (
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-white hover:underline">
                  {site.email}
                </a>
              </li>
            ) : null}
            <li>
              <Link href="/request-a-quote" className="hover:text-white hover:underline">
                Request a quote
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white hover:underline">
                Contact and directions
              </Link>
            </li>
            <li>
              <a href={site.social.youtube} className="hover:text-white hover:underline" rel="noopener noreferrer" target="_blank">
                YouTube channel<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}, Nagpur. All rights reserved.
          </p>
          <Link href="/privacy-policy" className="inline-block py-1 hover:text-white hover:underline">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
