import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

/**
 * Google Analytics 4 or Google Tag Manager, when an ID is set (see
 * .env.example). Their domains are added to the policy below only then, so a
 * site without analytics loads nothing from Google until a visitor plays a
 * video or reaches the map.
 */
const analyticsOn = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || process.env.NEXT_PUBLIC_GTM_ID?.trim());
const analyticsScript = analyticsOn ? " https://*.googletagmanager.com" : "";
const analyticsConnect = analyticsOn ? " https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com" : "";
const analyticsImg = analyticsOn ? " https://*.google-analytics.com https://*.googletagmanager.com" : "";

/**
 * Content Security Policy. Inline scripts are allowed because statically
 * generated pages cannot carry per-request nonces. Frames are limited to the
 * YouTube player and the Google map on the contact page.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${analyticsScript}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data:${analyticsImg}`,
  `connect-src 'self'${analyticsConnect}`,
  "font-src 'self'",
  "frame-src https://www.youtube-nocookie.com https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

const products = "/products";
const water = `${products}/water-park-equipment`;
const play = `${products}/playground-equipment`;
const gym = `${products}/outdoor-gym-equipment`;
const benches = `${products}/park-furniture/benches`;

/**
 * Pages of the previous website (lkequipment.in on IndiaMART) and where their
 * content now lives. Permanent (308) redirects keep old links and search
 * results working.
 */
const legacyRedirects: [string, string][] = [
  ["/index.html", "/"],
  ["/profile.html", "/about"],
  ["/quality.html", "/quality"],
  ["/enquiry.html", "/contact"],
  ["/corporate-video.html", "/videos"],
  ["/photos.html", "/projects"],
  ["/original-pics-at-site.html", "/projects"],
  ["/testimonial.html", "/about"],
  ["/franchisee.html", "/contact?type=distribution"],
  ["/sitemap.html", products],
  ["/new-items.html", products],

  ["/water-park-equipment.html", water],
  ["/water-park.html", water],
  ["/water-park-slides.html", `${water}/frp-water-slides`],
  ["/water-multiple-station.html", `${water}/aqua-play-stations`],
  ["/amusement-park.html", `${water}/aqua-play-stations/mini-water-park`],
  ["/mini-water-park.html", `${water}/aqua-play-stations/mini-water-park`],
  ["/rain-dance.html", `${water}/rain-dance-and-water-features/rain-dance-setup`],
  ["/rain-dance-setup-and-installation-service.html", `${water}/rain-dance-and-water-features/rain-dance-setup`],
  ["/swimming-pool.html", `${water}/rain-dance-and-water-features/mushroom-waterfall-umbrella`],

  ["/playground-equipment.html", play],
  ["/play-ground-equipment.html", play],
  ["/children-playground-equipment.html", play],
  ["/outdoor-playground-equipment.html", play],
  ["/children-park-equipment.html", `${play}/multiplay-systems`],
  ["/kids-playstation.html", `${play}/multiplay-systems`],
  ["/multiplay-playground-equipment.html", `${play}/multiplay-systems`],
  ["/play-stations.html", `${play}/multiplay-systems`],
  ["/lldpe-multiplay-station.html", `${play}/multiplay-systems/lldpe-multiplay-station`],
  ["/watching-tower-machines.html", `${play}/multiplay-systems/swing-with-slide`],
  ["/playground-slide.html", `${play}/slides`],
  ["/frp-playground-slide.html", `${play}/slides/frp-straight-slide`],
  ["/playground-swing.html", `${play}/swings`],
  ["/frp-dustbin.html", `${play}/swings`],
  ["/see-saw.html", `${play}/see-saws-and-rockers`],
  ["/merry-go-round.html", `${play}/merry-go-rounds`],
  ["/playground-climber.html", `${play}/climbers`],
  ["/net-climber.html", `${play}/climbers/net-climber`],

  ["/green-outdoor-gym.html", gym],
  ["/open-green-gym-equipment.html", gym],
  ["/open-gym-equipment.html", gym],
  ["/outdoor-fitness-and-gym-equipment.html", gym],
  ["/outdoor-green-gym-equipment.html", gym],
  ["/outdoor-physical-fitness-exercise-range.html", gym],

  ["/playground-bench.html", `${products}/park-furniture`],
  ["/cast-iron-bench.html", `${benches}/cast-iron-bench`],
  ["/fibre-reinforced-plastic-boat.html", `${benches}/cast-iron-bench`],
  ["/garden-benches.html", `${benches}/frp-strip-cast-iron-bench`],
  ["/park-garden-bench.html", `${benches}/frp-garden-bench`],
];

/** Short addresses people type or print on brochures. */
const aliasRedirects: [string, string][] = [
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
];

/**
 * One host for the whole site. When the site address starts with www., the bare
 * domain redirects to it (lkequipment.in/... to www.lkequipment.in/...), so
 * search engines see one version of every page. HTTP to HTTPS is left to the
 * host, which knows how requests reach it.
 */
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.lkequipment.in");
const hostRedirects = siteUrl.hostname.startsWith("www.")
  ? [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: siteUrl.hostname.slice(4) }],
        destination: `${siteUrl.origin}/:path*`,
        permanent: true,
      },
    ]
  : [];

/** Photos in /public change rarely; when one is replaced, give the new file a new name. */
const assetCache = "public, max-age=2592000, stale-while-revalidate=86400";

/**
 * GitHub Pages build (GITHUB_PAGES=true, see scripts/build-pages.mjs): a static
 * export served under /<repository>. Static hosting cannot run redirects, custom
 * headers, the proxy or server actions, so those are left out and the enquiry
 * form is swapped for a static version.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const pagesBasePath = "/lk-equipment-website";

const cssRules: NonNullable<NextConfig["turbopack"]>["rules"] = {
  "*.css": {
    loaders: ["@tailwindcss/turbopack"],
    as: "*.css",
  },
};

const serverConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // One quality for every photo: images without a quality prop resolve to the closest listed value, so all are
    // served at 90 instead of the default 75, which visibly softened the already-compressed source photos.
    qualities: [90],
    // Optimised photos are cached for 31 days. There is no purge, so a replaced photo needs a new file name.
    minimumCacheTTL: 2678400,
  },
  turbopack: { rules: cssRules },
  async redirects() {
    return [
      ...hostRedirects,
      ...[...legacyRedirects, ...aliasRedirects].map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: assetCache }] },
      { source: "/og/:path*", headers: [{ key: "Cache-Control", value: assetCache }] },
    ];
  },
};

/**
 * Photo widths of the GitHub Pages build. Without an image optimiser there,
 * scripts/build-pages.mjs writes a copy of every photo at each of these widths
 * (keep its WIDTHS list the same) and src/lib/image-loader.ts points srcset at
 * them; 1600 is the original, the longest side photos are saved at.
 */
const PAGES_DEVICE_SIZES = [640, 828, 1200, 1600];
const PAGES_IMAGE_SIZES = [128, 256, 384];

const pagesConfig: NextConfig = {
  output: "export",
  basePath: pagesBasePath,
  trailingSlash: true,
  poweredByHeader: false,
  env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath },
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: PAGES_DEVICE_SIZES,
    imageSizes: PAGES_IMAGE_SIZES,
  },
  turbopack: {
    rules: cssRules,
    resolveAlias: { "@/app/actions/enquiry": "./src/lib/enquiry-static.ts" },
  },
};

const nextConfig: NextConfig = isPages ? pagesConfig : serverConfig;

export default nextConfig;
