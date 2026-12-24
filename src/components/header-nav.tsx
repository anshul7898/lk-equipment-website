"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

import type { NavLink } from "@/lib/navigation";

type ProductMenu = { href: string; label: string; lane: string; links: NavLink[] }[];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden width="12" height="8" viewBox="0 0 12 8" className={`transition-transform ${open ? "rotate-180" : ""}`}>
      <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

const itemClass =
  "inline-flex h-11 items-center gap-1.5 rounded-full px-2.5 font-semibold text-[0.95rem] text-navy hover:bg-spray aria-[current=page]:bg-spray xl:px-3.5 xl:text-[0.975rem]";

export function HeaderNav({ productMenu, companyLinks, primaryLinks }: { productMenu: ProductMenu; companyLinks: NavLink[]; primaryLinks: NavLink[] }) {
  const [open, setOpen] = useState<"products" | "company" | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const productsId = useId();
  const companyId = useId();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close menus if this part of the page is hidden and kept for back navigation.
  useLayoutEffect(() => () => setOpen(null), []);

  const close = () => setOpen(null);
  const inSection = (prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        <li>
          <button
            type="button"
            className={`${itemClass} ${inSection("/products") ? "bg-spray" : ""}`}
            aria-expanded={open === "products"}
            aria-controls={productsId}
            onClick={() => setOpen((o) => (o === "products" ? null : "products"))}
          >
            Products <Chevron open={open === "products"} />
          </button>
          <div
            id={productsId}
            hidden={open !== "products"}
            className="absolute inset-x-5 top-full mt-px rounded-b-[var(--radius-card)] border border-t-0 border-mist bg-white p-8 shadow-[0_24px_48px_-24px_rgb(10_43_78_/_0.35)] md:inset-x-8"
          >
            <div className="grid grid-cols-4 gap-8">
              {productMenu.map((c) => (
                <div key={c.href} data-lane={c.lane}>
                  <span aria-hidden className="lane-bar mb-3 block h-1.5 w-12 rounded-full" />
                  <Link href={c.href} onClick={close} className="font-wide text-lg font-extrabold leading-tight hover:underline">
                    {c.label}
                  </Link>
                  <ul className="mt-3 space-y-1.5">
                    {c.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} onClick={close} className="text-slate hover:text-navy hover:underline">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-mist pt-5">
              <Link href="/products" onClick={close} className="link font-semibold">
                See the full product range
              </Link>
              <p className="text-slate">
                Need something not listed?{" "}
                <Link href="/contact?type=other" onClick={close} className="link font-semibold">
                  Describe your requirement
                </Link>
              </p>
            </div>
          </div>
        </li>
        {primaryLinks.map((l) => (
          <li key={l.href}>
            <Link href={l.href} onClick={close} aria-current={pathname === l.href ? "page" : undefined} className={itemClass}>
              {l.label}
            </Link>
          </li>
        ))}
        <li className="relative">
          <button
            type="button"
            className={`${itemClass} ${companyLinks.some((l) => inSection(l.href)) ? "bg-spray" : ""}`}
            aria-expanded={open === "company"}
            aria-controls={companyId}
            onClick={() => setOpen((o) => (o === "company" ? null : "company"))}
          >
            Company <Chevron open={open === "company"} />
          </button>
          <div
            id={companyId}
            hidden={open !== "company"}
            className="absolute left-0 top-full mt-3 w-64 rounded-[var(--radius-card)] border border-mist bg-white p-3 shadow-[0_24px_48px_-24px_rgb(10_43_78_/_0.35)]"
          >
            <ul>
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="block rounded-lg px-3 py-2.5 font-semibold hover:bg-spray aria-[current=page]:bg-spray"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </li>
        <li>
          <Link href="/contact" onClick={close} aria-current={pathname === "/contact" ? "page" : undefined} className={itemClass}>
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
