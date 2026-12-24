"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useLayoutEffect, useRef, useState, type FocusEvent as ReactFocusEvent } from "react";

import type { NavLink } from "@/lib/navigation";

type ProductMenu = { href: string; label: string; lane: string; image?: { src: string; blurDataURL: string }; links: NavLink[] }[];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden width="12" height="8" viewBox="0 0 12 8" className={`transition-transform ${open ? "rotate-180" : ""}`}>
      <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Menu items carry a cyan bar under the label: it slides in on hover and stays
 * on the current page or section. The bar is 3 px, cyan on white is 2.6:1, so
 * the current page also keeps the tinted pill (WCAG 1.4.11 via the pill).
 */
const itemClass =
  "relative inline-flex h-11 items-center gap-1.5 rounded-full px-2.5 font-semibold text-[0.95rem] text-navy transition-colors after:absolute after:inset-x-2.5 after:bottom-1 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-cyan after:transition-transform after:duration-300 after:ease-out-expo after:content-[''] hover:after:scale-x-100 aria-[current=page]:bg-spray aria-[current=page]:after:scale-x-100 xl:px-3 xl:text-[0.975rem] xl:after:inset-x-3";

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
    // Escape closes the open menu and puts focus back on its button, so keyboard
    // users are not left on a link that has just been hidden.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const trigger = navRef.current?.querySelector<HTMLButtonElement>(`button[aria-controls="${open === "products" ? productsId : companyId}"]`);
      const focusInside = navRef.current?.contains(document.activeElement);
      setOpen(null);
      if (focusInside) trigger?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, productsId, companyId]);

  // Close a menu once keyboard focus moves out of it, so an open panel never
  // covers the part of the page the visitor has tabbed to.
  const closeOnFocusOut = (e: ReactFocusEvent<HTMLLIElement>) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
  };

  // Close menus if this part of the page is hidden and kept for back navigation.
  useLayoutEffect(() => () => setOpen(null), []);

  const close = () => setOpen(null);
  const inSection = (prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-0.5">
        <li onBlur={closeOnFocusOut}>
          <button
            type="button"
            className={`${itemClass} ${inSection("/products") ? "bg-spray after:scale-x-100" : ""}`}
            aria-expanded={open === "products"}
            aria-controls={productsId}
            onClick={() => setOpen((o) => (o === "products" ? null : "products"))}
          >
            Products <Chevron open={open === "products"} />
          </button>
          <div
            id={productsId}
            hidden={open !== "products"}
            className="pop-in absolute inset-x-5 top-full mt-px rounded-b-[var(--radius-media)] border border-t-0 border-mist bg-white p-8 shadow-[var(--shadow-lift)] md:inset-x-8"
          >
            <div className="grid grid-cols-4 gap-8">
              {productMenu.map((c) => (
                <div key={c.href} data-lane={c.lane}>
                  <Link href={c.href} onClick={close} className="card-zoom group block">
                    {c.image ? (
                      <span className="relative mb-4 block aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] bg-spray">
                        <Image src={c.image.src} alt="" fill sizes="18rem" className="object-cover" placeholder="blur" blurDataURL={c.image.blurDataURL} />
                        <span aria-hidden className="lane-bar absolute inset-x-0 bottom-0 h-1.5" />
                      </span>
                    ) : (
                      <span aria-hidden className="lane-bar mb-3 block h-1.5 w-12 rounded-full" />
                    )}
                    <span className="font-wide text-lg font-extrabold leading-tight group-hover:underline">{c.label}</span>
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
        <li className="relative" onBlur={closeOnFocusOut}>
          <button
            type="button"
            className={`${itemClass} ${companyLinks.some((l) => inSection(l.href)) ? "bg-spray after:scale-x-100" : ""}`}
            aria-expanded={open === "company"}
            aria-controls={companyId}
            onClick={() => setOpen((o) => (o === "company" ? null : "company"))}
          >
            Company <Chevron open={open === "company"} />
          </button>
          <div
            id={companyId}
            hidden={open !== "company"}
            className="pop-in absolute left-0 top-full mt-3 w-64 rounded-[var(--radius-card)] border border-mist bg-white p-3 shadow-[var(--shadow-lift)]"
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
