import Link from "next/link";

import { site, telHref, whatsappHref } from "@/lib/site";

import { PhoneIcon } from "./site-header";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-2-1.2 7.4 7.4 0 01-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4a.5.5 0 000-.4c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c.6.3 1.1.4 1.5.6a3.6 3.6 0 001.6.1 2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

const DEFAULT_MESSAGE = "Hello L. K. Equipment, I would like to know more about your products.";

/** Floating WhatsApp button for wide screens. Renders nothing until a WhatsApp number is configured. */
export function WhatsAppFloat() {
  const href = whatsappHref(DEFAULT_MESSAGE);
  if (!href) return null;
  return (
    <aside aria-label="WhatsApp">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-30 hidden min-h-14 items-center gap-2 rounded-full bg-[#1f8f4e] px-5 font-bold text-white shadow-lg hover:bg-[#187540] md:inline-flex"
      >
        <WhatsAppIcon />
        WhatsApp us<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </aside>
  );
}

/**
 * Bottom action bar on small screens: call, quote and (if configured) WhatsApp.
 * On short screens (phones in landscape) it sits at the end of the page instead
 * of covering a third of the view.
 */
export function MobileActionBar() {
  const wa = whatsappHref(DEFAULT_MESSAGE);
  // Three buttons need tighter spacing to fit narrow phones.
  const size = wa ? "gap-1.5 px-2 text-[0.875rem]" : "px-3 text-[0.95rem]";
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-30 border-t border-mist bg-white px-3 py-2.5 md:hidden [@media(max-height:30rem)]:static">
      <div className={`grid gap-2 ${wa ? "grid-cols-3" : "grid-cols-2"}`}>
        <a href={telHref()} aria-label={`Call ${site.phone.display}`} className={`btn btn-outline min-h-11 ${size}`}>
          <PhoneIcon className={`h-4 w-4 ${wa ? "max-[379px]:hidden" : ""}`} />
          Call
        </a>
        <Link href="/request-a-quote" className={`btn btn-primary min-h-11 ${size}`}>
          {wa ? (
            <>
              <span className="max-[379px]:hidden">Get a quote</span>
              <span className="min-[380px]:hidden">Quote</span>
            </>
          ) : (
            "Get a quote"
          )}
        </Link>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className={`btn min-h-11 bg-[#1f8f4e] text-white ${size}`}>
            <WhatsAppIcon className="h-4 w-4 max-[379px]:hidden" />
            WhatsApp<span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : null}
      </div>
    </nav>
  );
}
