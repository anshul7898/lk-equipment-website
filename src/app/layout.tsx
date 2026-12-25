import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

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

/**
 * Archivo (SIL Open Font License), self-hosted. The Google Fonts files carry
 * the full weight (100-900) and width (62-125%) ranges; the site only uses
 * weights 400-800 and widths 100-125% (.font-wide and .font-widest in
 * globals.css), so the files in ./fonts are cut to those ranges, which makes
 * the preloaded file a third smaller with identical letterforms. To rebuild
 * them, see "Fonts" in README.md. Keep new styles inside these ranges.
 */
const archivo = localFont({
  src: "./fonts/archivo-latin.woff2",
  weight: "400 800",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  variable: "--font-archivo",
  display: "swap",
  // The automatic fallback would be measured at this file's default instance (SemiBold); "Archivo Fallback" in
  // globals.css keeps the metrics measured for regular text, so the swap from Arial moves no more text than before.
  adjustFontFallback: false,
});

/**
 * Accented Latin letters beyond Western European ones (for example in a name
 * typed into a form). Listed before the main face, but its unicode-range means
 * it downloads only when such a letter is on the page; not preloaded.
 */
const archivoExtended = localFont({
  src: "./fonts/archivo-latin-ext.woff2",
  weight: "400 800",
  declarations: [
    { prop: "font-stretch", value: "100% 125%" },
    {
      prop: "unicode-range",
      value:
        "U+100-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF",
    },
  ],
  variable: "--font-archivo-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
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
    <html lang="en-IN" className={`${archivo.variable} ${archivoExtended.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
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
