import type { Metadata } from "next";
import Link from "next/link";

import { categories, categoryHref } from "@/data/catalogue";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for is not on this website.",
};

export default function NotFound() {
  return (
    <section className="container-page py-16 md:py-24">
      <h1 className="font-wide text-[2.15rem] leading-[1.06] md:text-[3rem]">Page not found</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-slate">
        This page has moved or no longer exists. If you followed a link to one of our old product pages, the product is likely in one of the ranges
        below.
      </p>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2">
        {categories.map((c) => (
          <li key={c.slug} data-lane={c.lane}>
            <Link
              href={categoryHref(c.slug)}
              className="flex items-center gap-4 rounded-[var(--radius-card)] border border-mist px-5 py-4 text-lg font-extrabold hover:border-navy"
            >
              <span aria-hidden className="lane-bar h-8 w-1.5 shrink-0 rounded-full" />
              {c.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-navy">
          Go to the home page
        </Link>
        <Link href="/contact" className="btn btn-outline">
          Contact us
        </Link>
        <a href={telHref()} className="btn btn-outline tabular">
          Call {site.phone.display}
        </a>
      </div>
    </section>
  );
}
