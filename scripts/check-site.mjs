#!/usr/bin/env node
/**
 * Crawls a running copy of the site and checks every page in the sitemap.
 *
 *   npm run build && npm run start          (in one terminal)
 *   npm run check:site -- http://localhost:3000
 *
 * Checks: status codes, one h1 and no skipped heading levels, unique titles and
 * descriptions, canonical URL and og:url, robots meta, Open Graph image, valid
 * JSON-LD (with no offers, ratings or reviews, which the site does not have),
 * alt text, local images only, internal links and #anchors, the canonical URL
 * of linked pages left out of the sitemap, legacy redirects, the www host
 * redirect, robots.txt, the 404 page and security headers. Exits with code 1 if
 * anything fails.
 */
import nextConfig from "../next.config.ts";

const BASE = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.lkequipment.in").replace(/\/$/, "");
const WHATSAPP_ON = Boolean((process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""));

const failures = [];
const warnings = [];
const fail = (where, msg) => failures.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const htmlCache = new Map();
async function get(path, opts = {}) {
  return fetch(BASE + path, { redirect: "manual", ...opts });
}
async function getHtml(path) {
  if (!htmlCache.has(path)) {
    const res = await fetch(BASE + path, { redirect: "follow" });
    htmlCache.set(path, { status: res.status, html: res.ok ? await res.text() : "" });
  }
  return htmlCache.get(path);
}

const toPath = (url) => {
  const u = new URL(url, SITE_URL);
  return u.pathname + u.search;
};

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)(?:=("([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
    out[m[1].toLowerCase()] = m[3] ?? m[4] ?? m[5] ?? "";
  }
  return out;
}
const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, "gi"))].map((m) => attrs(m[1]));
}

function analyse(path, html) {
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const body = html.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<template\b[\s\S]*?<\/template>/gi, "");

  const title = decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "");
  const metas = tags(html, "meta");
  const description = decode(metas.find((m) => m.name === "description")?.content ?? "");
  const ogImage = metas.find((m) => m.property === "og:image")?.content;
  const canonical = tags(html, "link").find((l) => l.rel === "canonical")?.href;
  const ogUrl = metas.find((m) => m.property === "og:url")?.content;
  const robots = metas.find((m) => m.name === "robots")?.content ?? "";
  const googlebot = metas.find((m) => m.name === "googlebot")?.content ?? "";

  const headings = [...body.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  const images = tags(body, "img");
  const links = tags(body, "a").map((a) => decode(a.href ?? ""));
  const iframes = tags(body, "iframe");
  const ids = new Set([...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  return { title, description, ogImage, canonical, ogUrl, robots, googlebot, headings, images, links, iframes, jsonLd, ids };
}

// 1. Sitemap
const sitemapRes = await get("/sitemap.xml");
if (sitemapRes.status !== 200) {
  console.error(`Cannot read ${BASE}/sitemap.xml (status ${sitemapRes.status}). Is the server running?`);
  process.exit(1);
}
const sitemapXml = await sitemapRes.text();
const pages = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !/\.(webp|jpg|png)$/.test(u));
const pagePaths = [...new Set(pages.filter((u) => u.startsWith(SITE_URL)).map(toPath))];
if (pagePaths.length < 20) fail("sitemap.xml", `only ${pagePaths.length} pages listed`);
for (const u of pages) if (!u.startsWith(SITE_URL)) fail("sitemap.xml", `URL outside ${SITE_URL}: ${u}`);

// 2. Pages
const titles = new Map();
const descriptions = new Map();
const linkTargets = new Map();
for (const path of pagePaths) {
  const res = await get(path);
  if (res.status !== 200) {
    fail(path, `status ${res.status}`);
    continue;
  }
  const html = await res.text();
  htmlCache.set(path, { status: 200, html });
  const a = analyse(path, html);

  if (!a.title) fail(path, "missing <title>");
  // Google cuts titles at about 600 px. The site name at the end may be cut (Google shows it above the result anyway),
  // but the part before " | " must fit: about 60 characters.
  else if (a.title.split(" | ")[0].length > 60 || a.title.length > 75) warn(path, `title is ${a.title.length} characters: ${a.title}`);
  if (!a.description) fail(path, "missing meta description");
  else if (a.description.length < 50 || a.description.length > 170) warn(path, `description is ${a.description.length} characters`);
  titles.set(a.title, [...(titles.get(a.title) ?? []), path]);
  descriptions.set(a.description, [...(descriptions.get(a.description) ?? []), path]);

  if (a.canonical !== SITE_URL + (path === "/" ? "" : path) && a.canonical !== SITE_URL + path) fail(path, `canonical is ${a.canonical}`);
  if (a.ogUrl !== a.canonical) fail(path, `og:url ${a.ogUrl} differs from the canonical URL`);
  if (!a.ogImage) fail(path, "missing og:image");
  if (/noindex/.test(a.robots)) fail(path, "page is marked noindex");
  if (!/max-image-preview:large/.test(a.googlebot)) fail(path, "googlebot meta without max-image-preview:large");

  const h1s = a.headings.filter((h) => h === 1).length;
  if (h1s !== 1) fail(path, `${h1s} h1 elements`);
  if (a.headings[0] !== 1) fail(path, `first heading is h${a.headings[0]}`);
  for (let i = 1; i < a.headings.length; i++) {
    if (a.headings[i] > a.headings[i - 1] + 1) {
      fail(path, `heading level skips from h${a.headings[i - 1]} to h${a.headings[i]}`);
      break;
    }
  }

  for (const img of a.images) {
    if (!("alt" in img)) fail(path, `image without alt: ${img.src}`);
    const src = decode(img.src ?? "");
    if (/^https?:/.test(src)) fail(path, `external image: ${src}`);
  }
  for (const f of a.iframes) {
    const src = decode(f.src ?? "");
    if (!/^https:\/\/www\.(google\.com\/maps|youtube-nocookie\.com\/embed)/.test(src)) fail(path, `unexpected iframe: ${src}`);
    if (!f.title) fail(path, "iframe without title");
  }

  const types = [];
  for (const raw of a.jsonLd) {
    try {
      const data = JSON.parse(raw);
      for (const item of [data].flat()) types.push(item["@type"]);
      // The site sells by quotation and publishes no reviews: none of these may appear.
      if (/"(offers|aggregateRating|review|price|priceCurrency)"\s*:/.test(raw)) fail(path, "JSON-LD has offers, prices, ratings or reviews");
    } catch (e) {
      fail(path, `invalid JSON-LD: ${e.message}`);
    }
  }
  if (path !== "/" && !types.includes("BreadcrumbList")) fail(path, "no BreadcrumbList JSON-LD");
  if (/^\/products\/[^/]+\/[^/]+\/[^/]+$/.test(path) && !types.includes("Product")) fail(path, "no Product JSON-LD");

  for (const href of a.links) {
    if (!href) {
      fail(path, "link without href");
      continue;
    }
    if (href.startsWith("tel:")) {
      if (!/^tel:\+\d{8,15}$/.test(href)) fail(path, `malformed phone link ${href}`);
      continue;
    }
    if (href.startsWith("https://wa.me/") && !WHATSAPP_ON) fail(path, "WhatsApp link shown although no WhatsApp number is configured");
    if (href.startsWith("mailto:") || /^https?:/.test(href)) continue;
    if (href.startsWith("#")) {
      if (href.length > 1 && !a.ids.has(href.slice(1))) fail(path, `anchor ${href} not found on the page`);
      continue;
    }
    if (!href.startsWith("/")) {
      fail(path, `unexpected link ${href}`);
      continue;
    }
    linkTargets.set(href, [...(linkTargets.get(href) ?? []), path]);
  }
}

for (const [t, paths] of titles) if (paths.length > 1) fail("titles", `"${t}" is used on ${paths.join(", ")}`);
for (const paths of descriptions.values()) if (paths.length > 1) fail("descriptions", `the same description is used on ${paths.join(", ")}`);

// 3. Internal links and anchors
for (const [href, from] of linkTargets) {
  const [pathAndQuery, hash] = href.split("#");
  const target = await getHtml(pathAndQuery || "/");
  if (target.status !== 200) {
    fail(from[0], `link to ${href} returns ${target.status}`);
    continue;
  }
  if (hash && !new RegExp(`\\sid="${hash}"`).test(target.html)) fail(from[0], `link to ${href}: anchor not found`);
  // A linked page left out of the sitemap must name a sitemap page as its canonical URL.
  const linkedPath = new URL(pathAndQuery || "/", SITE_URL).pathname;
  if (!pagePaths.includes(linkedPath) && !pagePaths.includes(pathAndQuery)) {
    const canonical = analyse(linkedPath, target.html).canonical ?? "";
    if (!pagePaths.includes(toPath(canonical))) fail(linkedPath, `not in the sitemap, and its canonical URL ${canonical} is not either`);
  }
}

// 4. Legacy redirects
const allRedirects = await nextConfig.redirects();
const redirects = allRedirects.filter((r) => !r.has);
for (const r of allRedirects.filter((r) => r.has?.[0]?.type === "host")) {
  // The bare domain redirects to www. Node's fetch cannot set the Host header, so use a raw request.
  const host = r.has[0].value;
  const res = await new Promise((resolve, reject) => {
    const u = new URL(BASE + "/about");
    import("node:http").then(({ request }) =>
      request({ host: u.hostname, port: u.port, path: u.pathname, headers: { host } }, (r) => (r.resume(), resolve(r)))
        .on("error", reject)
        .end(),
    );
  });
  const location = res.headers.location ?? "";
  if (res.statusCode !== 308 || location !== `${SITE_URL}/about`) fail(`host ${host}`, `expected 308 to ${SITE_URL}/about, got ${res.statusCode} ${location}`);
}
for (const r of redirects) {
  const res = await get(r.source);
  const location = res.headers.get("location") ?? "";
  if (res.status !== 308) fail(r.source, `expected 308, got ${res.status}`);
  else if (toPath(location) !== r.destination) fail(r.source, `redirects to ${location}, expected ${r.destination}`);
  const dest = await getHtml(r.destination);
  if (dest.status !== 200) fail(r.source, `destination ${r.destination} returns ${dest.status}`);
}

// 5. robots.txt, 404 page, security headers
const robotsTxt = await (await get("/robots.txt")).text();
if (!robotsTxt.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) fail("robots.txt", "no sitemap line");
if (/Disallow: \/\s*$/m.test(robotsTxt)) fail("robots.txt", "disallows the whole site");

for (const missing of ["/no-such-page", "/products/no-such-range", "/products/playground-equipment/slides/no-such-slide"]) {
  const res = await get(missing);
  const html = await res.text();
  if (res.status !== 404) fail(missing, `expected 404, got ${res.status}`);
  if (!/<meta name="robots" content="noindex"/.test(html)) fail(missing, "404 page is not noindex");
}

const home = await get("/");
for (const header of ["content-security-policy", "x-content-type-options", "referrer-policy", "x-frame-options", "permissions-policy"]) {
  if (!home.headers.get(header)) fail("headers", `missing ${header}`);
}
if (home.headers.get("x-powered-by")) fail("headers", "x-powered-by is sent");

// Report
console.log(`Checked ${pagePaths.length} pages, ${linkTargets.size} internal link targets and ${redirects.length} legacy redirects on ${BASE}.`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of warnings) console.log(`  - ${w}`);
}
if (failures.length) {
  console.log(`\n${failures.length} failure(s):`);
  for (const f of failures) console.log(`  - ${f}`);
  process.exit(1);
}
console.log("\nAll checks passed.");
