import type { Metadata } from "next";
import Link from "next/link";

import { ArrowIcon } from "@/components/icons";
import { categories, categoryHref } from "@/data/catalogue";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for is not on this website.",
};

export default function NotFound() {
  return (
    <section className="container-page py-16 md:py-24">
      <h1 className="intro-in font-widest text-[clamp(2.15rem,3.4vw+1rem,3.9rem)] leading-[1.02]">Page not found</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-slate">
        This page has moved or no longer exists. If you followed a link to one of our old product pages, the product is likely in one of the ranges
        below.
      </p>
      <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {categories.map((c) => (
          <li key={c.slug} data-lane={c.lane}>
            <Link
              href={categoryHref(c.slug)}
              className="card-lift group flex items-center gap-4 rounded-[var(--radius-card)] border border-mist bg-white px-5 py-4 text-lg font-extrabold shadow-[var(--shadow-card)]"
            >
              <span aria-hidden className="lane-bar h-8 w-1.5 shrink-0 rounded-full" />
              <span className="min-w-0 flex-1">{c.name}</span>
              <ArrowIcon className="h-5 w-5 shrink-0 text-cyan-ink" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-navy">
          Go to the home page
          <ArrowIcon />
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
