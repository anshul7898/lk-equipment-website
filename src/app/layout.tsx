import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";

import { Analytics } from "@/components/analytics";
import { BackToTop } from "@/components/back-to-top";
import { MobileActionBar, WhatsAppFloat } from "@/components/contact-actions";
import { PageTransition } from "@/components/page-transition";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { DEFAULT_OG_IMAGE, robotsMetadata, verificationMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Water park and playground equipment manufacturer in India | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  // Previews (SITE_NOINDEX, GitHub Pages, Vercel previews) are kept out of search results.
  robots: robotsMetadata,
  verification: verificationMetadata(),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a2b4e",
};

/**
 * Browsers without CSS cascade layers (roughly Chrome and Edge before 99, Safari
 * before 15.4, Firefox before 97, and many older smart TVs) ignore the main
 * stylesheet, so they get a plain readable one instead. Modern browsers never
 * download it.
 */
const legacyStyles = `if(!window.CSSLayerBlockRule){var l=document.createElement("link");l.rel="stylesheet";l.href="${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/legacy.css";document.head.appendChild(l);document.documentElement.className+=" legacy"}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${archivo.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: legacyStyles }} />
      </head>
      {/* The bottom padding matches the phone action bar (4rem plus its border), which stops being fixed on short screens. */}
      <body className="min-h-viewport flex flex-col bg-white pb-[calc(4rem+1px)] md:pb-0 [@media(max-height:30rem)]:pb-0">
        <SiteHeader />
        <main id="main" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter />
        <WhatsAppFloat />
        <BackToTop aboveWhatsApp={Boolean(site.whatsapp)} />
        <MobileActionBar />
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
