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
 * Two families (SIL Open Font License, licence files in ./fonts), self-hosted:
 * Plus Jakarta Sans for headings and Inter for text and controls. The files are
 * the Fontsource latin and latin-ext subsets cut to weights 400 to 800, which
 * keeps the two preloaded files at about 55 KB together. To rebuild them, see
 * "Fonts" in README.md. The fallback faces that hold the layout while they load
 * are in globals.css, so next/font adjusts nothing here.
 */
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 800",
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: false,
});

const jakarta = localFont({
  src: "./fonts/jakarta-latin.woff2",
  weight: "400 800",
  variable: "--font-jakarta",
  display: "swap",
  adjustFontFallback: false,
});

/**
 * Accented Latin letters beyond Western European ones (for example in a name
 * typed into a form) and the rupee sign. Listed before the main faces, but
 * their unicode-range means they download only when such a character is on
 * the page; not preloaded.
 */
const interExt = localFont({
  src: "./fonts/inter-latin-ext.woff2",
  weight: "400 800",
  declarations: [{ prop: "unicode-range", value: "U+100-130,U+132-148,U+14A-151,U+154-1C3,U+1C5-254,U+256-27B,U+27E-284,U+286-290,U+292-2A4,U+2A6-2BA,U+2BD-2C5,U+2C7-2CC,U+2CE-2D7,U+2DD-2FF,U+1D00-1DBF,U+1E00-1E9B,U+1E9D-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20AF,U+20B1-20B5,U+20B8-20BA,U+20BC-20BF,U+2113,U+2C7C,U+2C7F,U+A7FF" }],
  variable: "--font-inter-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
});

const jakartaExt = localFont({
  src: "./fonts/jakarta-latin-ext.woff2",
  weight: "400 800",
  declarations: [{ prop: "unicode-range", value: "U+100-130,U+132-148,U+14A-151,U+154-17E,U+18F,U+192,U+1A0-1A1,U+1AF-1B0,U+1C4-1CC,U+1E6-1E7,U+1EA-1EB,U+1FA-21B,U+22A-22D,U+230-233,U+237,U+259,U+2C7,U+2DD,U+1E08-1E09,U+1E0C-1E0F,U+1E14-1E17,U+1E1C-1E1D,U+1E20-1E21,U+1E24-1E25,U+1E2A-1E2B,U+1E2E-1E2F,U+1E36-1E37,U+1E3A-1E3B,U+1E42-1E49,U+1E4C-1E53,U+1E5A-1E5B,U+1E5E-1E69,U+1E6C-1E6F,U+1E78-1E7B,U+1E80-1E85,U+1E8E-1E8F,U+1E92-1E93,U+1E97,U+1E9E,U+1EF2-1EF9,U+2020,U+20A1,U+20A3-20A4,U+20A6-20AB,U+20AD-20AE,U+20B1-20B5,U+20B8-20BA,U+20BC-20BF,U+2113" }],
  variable: "--font-jakarta-ext",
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
    <html lang="en-IN" className={`${inter.variable} ${interExt.variable} ${jakarta.variable} ${jakartaExt.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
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
