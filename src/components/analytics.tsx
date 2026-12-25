"use client";

import Script from "next/script";
import { lazy, Suspense, useEffect } from "react";

import { analyticsEnabled, analyticsIds, trackEvent } from "@/lib/analytics";

/** Field Core Web Vitals: a separate chunk, downloaded only when analytics is on (no cost to pages otherwise). */
const LazyWebVitals = lazy(() => import("./web-vitals").then((m) => ({ default: m.WebVitals })));
const WebVitals = () => (
  <Suspense fallback={null}>
    <LazyWebVitals />
  </Suspense>
);

/**
 * Loads GA4 or GTM after the page is interactive, and reports clicks on phone,
 * email and WhatsApp links anywhere on the site. Renders nothing while no
 * analytics ID is configured.
 *
 * Page views: GA4's enhanced measurement ("page changes based on browser
 * history events", on by default) records navigation between pages.
 */
export function Analytics() {
  useEffect(() => {
    if (!analyticsEnabled) return;
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const page = window.location.pathname;
      if (href.startsWith("tel:")) trackEvent({ name: "phone_call_click", params: { page } });
      else if (href.startsWith("mailto:")) trackEvent({ name: "email_click", params: { page } });
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent({ name: "whatsapp_click", params: { page } });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (analyticsIds.gtm) {
    return (
      <>
        <WebVitals />
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${analyticsIds.gtm}');`}
        </Script>
      </>
    );
  }

  if (analyticsIds.ga) {
    return (
      <>
        <WebVitals />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${analyticsIds.ga}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${analyticsIds.ga}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
        </Script>
      </>
    );
  }

  return null;
}
