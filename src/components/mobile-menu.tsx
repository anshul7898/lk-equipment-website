"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";

import type { NavLink } from "@/lib/navigation";

import { ArrowIcon } from "./icons";
import { Logo } from "./logo";

type ProductMenu = { href: string; label: string; lane: string; image?: { src: string; blurDataURL: string }; links: NavLink[] }[];

export function MobileMenu({
  productMenu,
  companyLinks,
  primaryLinks,
  phone,
}: {
  productMenu: ProductMenu;
  companyLinks: NavLink[];
  primaryLinks: NavLink[];
  phone: { tel: string; display: string };
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  const open = () => {
    dialogRef.current?.showModal();
    setIsOpen(true);
  };
  const close = () => dialogRef.current?.close();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full border-2 border-navy px-4 font-bold max-[389px]:w-11 max-[389px]:px-0"
      >
        <svg aria-hidden width="18" height="14" viewBox="0 0 18 14">
          <path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="max-[389px]:sr-only">Menu</span>
      </button>
      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => setIsOpen(false)}
        className="mobile-menu h-viewport m-0 max-h-none w-full max-w-none overflow-y-auto bg-white p-0 text-navy shadow-[var(--shadow-lift)] sm:ml-auto sm:mr-0 sm:max-w-[30rem]"
      >
        <div className="sticky top-0 z-10 flex min-h-[4.5rem] items-center justify-between border-b border-mist bg-white px-5">
          <Link href="/" onClick={close} aria-label="L. K. Equipment home">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={close}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border-2 border-navy px-4 font-bold max-[389px]:w-11 max-[389px]:px-0"
          >
            <svg aria-hidden width="14" height="14" viewBox="0 0 14 14">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="max-[389px]:sr-only">Close</span>
          </button>
        </div>
        <nav aria-label="Mobile" className="px-5 pb-10 pt-6">
          <p className="text-sm font-semibold text-slate">Products</p>
          <ul className="mt-3 space-y-5">
            {productMenu.map((c) => (
              <li key={c.href} data-lane={c.lane} className="border-l-4 border-[var(--lane)] pl-4">
                <Link href={c.href} onClick={close} className="flex items-center gap-3 font-wide text-xl font-extrabold">
                  {c.image ? (
                    <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-spray">
                      <Image src={c.image.src} alt="" fill sizes="4rem" className="object-cover" placeholder="blur" blurDataURL={c.image.blurDataURL} />
                    </span>
                  ) : null}
                  {c.label}
                </Link>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={close} className="text-slate underline-offset-4 hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li>
              <Link href="/products" onClick={close} className="link font-semibold">
                See the full product range
              </Link>
            </li>
          </ul>
          <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-mist pt-6 text-lg font-semibold">
            {[...primaryLinks, ...companyLinks, { href: "/contact", label: "Contact" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href="/request-a-quote" onClick={close} className="btn btn-primary w-full">
              Request a quote
              <ArrowIcon />
            </Link>
            <a href={`tel:${phone.tel}`} className="btn btn-outline w-full">
              Call {phone.display}
            </a>
          </div>
        </nav>
      </dialog>
    </div>
  );
}
