import Link from "next/link";

import { absoluteUrl } from "@/lib/site";

import { JsonLd } from "./json-ld";

export type Crumb = { href: string; label: string };

export function Breadcrumbs({ items, tone = "dark" }: { items: Crumb[]; tone?: "dark" | "light" }) {
  const all = [{ href: "/", label: "Home" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${tone === "light" ? "text-foam" : "text-slate"}`}>
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                {last ? (
                  <span aria-current="page" className={`py-1 ${tone === "light" ? "text-white" : "text-navy"}`}>
                    {c.label}
                  </span>
                ) : (
                  <>
                    <Link href={c.href} className="inline-block py-1 underline-offset-4 hover:underline">
                      {c.label}
                    </Link>
                    <svg aria-hidden width="6" height="10" viewBox="0 0 6 10" className="opacity-60">
                      <path d="M1 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
        }}
      />
    </>
  );
}
