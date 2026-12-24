import Link from "next/link";

import { companyLinks, primaryLinks, productMenu } from "@/lib/navigation";
import { site, telHref } from "@/lib/site";

import { HeaderNav } from "./header-nav";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-mist bg-white">
      <a href="#main" className="sr-only rounded-full bg-yellow px-4 py-2 font-bold focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50">
        Skip to content
      </a>
      <div className="container-page relative flex h-[72px] items-center gap-3 sm:gap-4 xl:gap-6">
        <Link href="/" aria-label="L. K. Equipment home" className="shrink-0">
          <Logo />
        </Link>
        <HeaderNav productMenu={productMenu} companyLinks={companyLinks} primaryLinks={primaryLinks} />
        <div className="ml-auto flex items-center gap-3">
          <a href={telHref()} className="hidden items-center gap-2 whitespace-nowrap font-bold tabular hover:underline xl:inline-flex">
            <PhoneIcon />
            {site.phone.display}
          </a>
          <Link href="/request-a-quote" className="btn btn-primary hidden sm:inline-flex">
            Request a quote
          </Link>
          <MobileMenu productMenu={productMenu} companyLinks={companyLinks} primaryLinks={primaryLinks} phone={site.phone} />
        </div>
      </div>
    </header>
  );
}

export function PhoneIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.58a1 1 0 01-.25 1l-2.2 2.2z" />
    </svg>
  );
}
