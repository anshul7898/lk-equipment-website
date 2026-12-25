# L. K. Equipment website

The website of L. K. Equipment, Nagpur: water park equipment, playground equipment, outdoor gyms, and park furniture and amenities. It replaces the IndiaMART storefront at www.lkequipment.in. Visitors browse the range and send quotation requests and enquiries. There is no checkout and no prices.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Pages are generated at build time; the enquiry forms run as Server Actions on the server.

Before launch, go through [docs/content-audit.md](docs/content-audit.md): it records what was taken from the old site, what was left out and why, and the details the owner still has to confirm. [docs/catalogue-audit.md](docs/catalogue-audit.md) does the same for the printed product catalogue; its section D lists what the owner has to confirm from it.

## Quick start

Use Node.js 24 (the version the project was built and tested with; Next.js 16 itself needs 20.9 or later).

```bash
npm install
cp .env.example .env.local   # optional: fill in what you have
npm run dev                  # http://localhost:3000
```

Every variable is optional for local work. Without delivery settings the forms still work up to the point of sending, then say that online enquiries are not switched on.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (139 pages; every product page is static) |
| `npm start` | Serves the production build on port 3000 (`PORT` changes it) |
| `npm run lint` | ESLint |
| `npm test` | Content, form validation and rate limit tests |
| `npm run check:site -- <url>` | Crawls a running copy of the site and checks every page (see Testing) |
| `npm run add-image -- ...` | Converts a photo for the site (see Photos) |
| `npm run catalogue-images` | Rebuilds the catalogue model pictures from `assets/catalogue/enhanced/` (see Photos) |

## Where things are

```
src/app/               One folder per page, plus sitemap.ts, robots.ts and not-found.tsx
src/app/actions/       enquiry.ts, the Server Action behind both enquiry forms
src/components/        Header, footer, forms, gallery, lightbox, video player and page sections
src/data/              Content: products, catalogue models, clients, videos, certificates, gallery and the image lists
src/lib/               Business details (site.ts), SEO helpers, form validation, delivery, rate limit
src/proxy.ts           Returns a real 404 status for product addresses that do not exist
next.config.ts         Security headers, image formats and redirects from the old .html pages
public/images/         Every photo, as WebP, served by this site (nothing is hotlinked)
scripts/               check-site.mjs (site crawler), add-image.mjs (photo converter) and catalogue-images.mjs (catalogue pictures)
assets/catalogue/      Original and enhanced catalogue pictures, kept out of git (see its README.md)
tests/                 Tests run by npm test
docs/content-audit.md  Audit of the old site and the owner's confirmation list
docs/catalogue-audit.md  Audit of the printed catalogue, the picture mapping and its confirmation list
docs/seo/              SEO report, keyword map, content plan and the owner's SEO tasks
```

## Updating content

Content lives in typed files under `src/data/` and in `src/lib/site.ts`. After an edit, run `npm test` and `npm run build`, then deploy.

### Business details

`src/lib/site.ts` holds the company name, office and factory addresses, GSTIN, leadership and YouTube channel. The phone number, WhatsApp number and email come from environment variables (see `.env.example`).

### Products

`src/data/catalogue.ts` holds the four ranges, their subcategories and every product. A product has:

- `slug` (its address), `name`, `category` and `sub`
- `summary`, one sentence used on cards and in search results, and `description`, a list of paragraphs
- `specs`, label and value pairs, and an optional `variants` table for products sold in several sizes
- `applications`, and optional `seoTitle` and `seoDescription` (the tests reject descriptions over 170 characters)
- `sources`, the old listing pages the information came from

A product's photos are the image set with the same name as its slug in `src/data/images.generated.ts`; the first photo is the main one. Product pages, sitemap entries, quote form options and related products update by themselves.

Add only specifications the company has confirmed, and never add prices: every product shows "Request a Quote" instead. The tests fail if something that looks like a price (₹, Rs, INR, per piece) appears in the product data.

### Photos

1. Convert the photo: `npm run add-image -- --folder products --name arch-swing-5 --alt "Four-seater arch swing in a society garden" ~/Desktop/photo.jpg`. It saves a WebP copy (longest side 1600 px) under `public/images/<folder>/` and prints an entry.
2. Paste the entry into the right list in `src/data/images.generated.ts`: `imageSets["arch-swing"]` for a product, `imageSets["gallery-playgrounds"]` or `imageSets["gallery-water-parks"]` for the Projects page, `siteImages` for page photos, `videoThumbnails` (keyed by video id) for videos.
3. Run `npm test`: it checks that every listed file exists and has alt text.

Use only the company's own photos. Describe what the photo shows in the alt text. Leave out photos in which children can be recognised. Name a client or site in a caption only with that client's agreement.

The Projects page takes its photos from `src/data/gallery.ts`, which picks photos from the product sets, the two gallery sets and the catalogue site photos.

#### Catalogue models

`src/data/catalogue-models.ts` lists every model in the printed catalogue: code, name, printed size, page, and the product and range it belongs to. Range pages show the models as a picture grid, and product pages as a table. Copy codes and sizes exactly as printed; leave out anything the catalogue does not print.

The pictures are cut out of the catalogue page photos as described in [docs/catalogue-audit.md](docs/catalogue-audit.md), section C. To add or replace one, save a PNG in `assets/catalogue/enhanced/` under the model's file name (code and name, as in `sr-gb-143-frp-strip-ci-bench.png`), mark the model `picture: true`, and run `npm run catalogue-images`. It writes the WebP copies to `public/images/catalogue/` and updates `src/data/catalogue-images.generated.ts`. Then run `npm test`.

### Certificates

`src/data/certifications.ts` is empty on purpose; the comment at the top explains why the old ISO 9001:2008 and MSSIDC certificates are not shown. After checking a current certificate document, add an entry with the standard, issuing body, certificate number and validity dates. To offer the document itself, save it in `public/certificates/` and set `file`.

The Quality page shows a Certificates section only while at least one entry is within its validity dates. The running site re-checks the dates about once a day, so an expired certificate disappears by itself; adding or renewing one needs an edit and a rebuild.

### Clients, industries and videos

- `src/data/clients.ts`: organisations named as customers, the industries served, and `showcaseClients`, the customers shown as logo cards in the "Trusted by leading organisations" section (`src/components/client-section.tsx`). Logo files, their sources and the approvals still needed are listed in [docs/client-logos.md](docs/client-logos.md). Add a logo or a testimonial only with the business owner's approval and, where required, the organisation's permission. Never use emblems that carry the State Emblem of India. Military and school crests (Brigade of the Guards, Army Public School) need written permission from the unit or school before launch.
- `src/data/videos.ts`: YouTube id, title, description, upload date and section (company, product or design). Save the thumbnail from `https://i.ytimg.com/vi/<id>/hqdefault.jpg`, convert it with `npm run add-image -- --folder videos --name <id> <file>`, and add it to `videoThumbnails`.

## Enquiry forms

There are two forms: the quotation request (on `/request-a-quote`, and on every product page with the product filled in) and the general enquiry on `/contact`, which has the enquiry types from the brief. Both send to `src/app/actions/enquiry.ts`, which:

1. ignores submissions that fill the hidden honeypot field;
2. checks every field on the server (`src/lib/enquiry-schema.ts`; Indian mobile numbers are stored as +91 numbers);
3. refuses a form sent less than 3 seconds after the page loaded;
4. accepts at most 5 enquiries from one IP address in 10 minutes;
5. sends the enquiry by email, by webhook, or both, with a reference such as `LKE-261224-3F9A0C` (date and six random characters).

What the visitor sees:

| Situation | Message |
| --- | --- |
| Neither email nor webhook is set up | "Online enquiries are not switched on yet", with the phone number. The details stay in the form. |
| Sending failed | Asks them to try again in a few minutes or call. The error is written to the server log. |
| Sent | Confirms receipt, names the mobile number we will call and shows the reference. |

The site never shows a success message unless the enquiry was actually delivered.

### Email

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `ENQUIRY_TO` (and `ENQUIRY_FROM` if the sender differs from the login) in the hosting environment, then restart or redeploy. Each enquiry arrives with a subject such as "Quotation request: Arch swings (2 and 4 seater) (Pune) [LKE-261224-3F9A0C]" and replies go to the visitor's email when they gave one. Send a test enquiry from both forms after setting it up.

### Webhook

Set `ENQUIRY_WEBHOOK_URL`, and `ENQUIRY_WEBHOOK_SECRET` to have it sent in the `x-enquiry-secret` header. Each enquiry is a JSON POST with these fields (empty ones are left out):

`reference`, `receivedAt` (ISO time), `kind` (`product` or `general`), `enquiryType`, `product`, `productUrl`, `name`, `company`, `mobile` (international format), `email`, `city`, `state`, `quantity`, `details`, `requirements`, `page` (the page it was sent from).

A response other than 2xx, or no response within 10 seconds, counts as a failure. If email and webhook are both set, the enquiry counts as delivered when either one succeeds.

### Spam protection

The honeypot and time check stop simple bots. The rate limit is kept in each server's memory and starts again after a restart. That suits a single Node.js server; on serverless or multi-server hosting each instance counts separately, so use the host's firewall or rate limiting as well. If spam still gets through, add a CAPTCHA and allow its domain in the Content Security Policy in `next.config.ts`.

## WhatsApp

WhatsApp is off until `NEXT_PUBLIC_WHATSAPP_NUMBER` is set, because the current website does not publish an official WhatsApp number. Set it (digits with country code) and rebuild: WhatsApp then appears in the mobile action bar, as a floating button on larger screens, on product pages (with a message that names the product) and on the contact page.

## Deployment

The site needs a Node.js server for the forms and `src/proxy.ts`, so a static export will not work. Either:

- **Vercel**: import the project, add the environment variables, deploy.
- **Any Node.js host** (VPS or platform): `npm ci && npm run build && npm start` behind HTTPS. If the site runs on more than one instance, set `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` before building (see `.env.example`).

Before switching the domain:

1. Settle the items in the confirmation list in `docs/content-audit.md`, above all the official phone number.
2. Set the environment variables, including email or webhook delivery, and send a test enquiry from both forms.
3. Find out who controls the DNS for lkequipment.in (the domain registrar account or IndiaMART, which hosts the current site) and point the domain at the new host.
4. Once HTTPS works on every address, add a `Strict-Transport-Security` header at the host if it does not add one itself.

The 49 old `.html` addresses redirect permanently (308) to the matching new pages, so old links and search results keep working. After launch, submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and update the website link on the company's Google Business Profile, YouTube channel and IndiaMART listing.

Security headers, including the Content Security Policy, are set in `next.config.ts`. Google Analytics and Tag Manager domains are added automatically when their IDs are set; a chat widget or another embed means adding its domains there, or the browser will block it.

### GitHub Pages preview

`npm run build:pages` makes a static copy in `out/` for GitHub Pages (`.github/workflows/pages.yml` deploys it on every push to `main`). It has no forms, redirects, custom headers or image optimiser. To make up for the missing optimiser, the script saves a smaller copy of every photo at each width the page asks for (`photo.w640.webp` and so on, see `src/lib/image-loader.ts`), so phones do not download 1600 px originals. The script edits a few source files during the build and puts them back afterwards, so do not edit files while it runs.

## Performance

Measurements and what was changed are in [docs/performance-report.md](docs/performance-report.md). Keep to these when changing the site:

- **Photos** go through `next/image`. A photo that is on screen when a page opens on a phone (usually the page's largest element) needs `loading="eager"` and `fetchPriority="high"`, or `preload` for a hero; everything else stays lazy. Do not hotlink photos.
- **Fonts.** Archivo is self-hosted in `src/app/fonts/`, cut to the weights (400 to 800) and widths (100 to 125%) the site uses. A style outside those ranges is shown at the nearest one. To rebuild the files from the Google Fonts originals (Python with `pip install fonttools brotli`): `fonttools varLib.instancer Archivo.woff2 wght=400:800 wdth=100:125 -o archivo-latin.woff2` for the latin and latin-ext subsets.
- **Embeds** (maps, video) load only when needed: videos on play (`VideoFacade`), the map as the visitor scrolls near it (`LazyFrame`).
- **Client components** (`"use client"`) only where something needs the browser. Import data files into them as types only, so the catalogue is not sent to the browser.
- **Caching.** Pages are prerendered and revalidate daily. Files in `/_next/static` (scripts, styles, fonts) are cached for a year, since their names change with their content. Photos in `/images` and optimised photos are cached for about a month, so a replaced photo needs a new file name.

## Search engines and analytics

The full SEO report, keyword map and owner checklist are in [docs/seo/](docs/seo/). In short:

- `NEXT_PUBLIC_SITE_URL` sets canonical addresses, the sitemap and structured data. When it starts with `www.`, the bare domain redirects permanently to it.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` add the Search Console and Bing verification tags (a DNS record verifies the whole domain instead and needs no code).
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` (GA4, `G-...`) or `NEXT_PUBLIC_GTM_ID` (`GTM-...`) switches analytics on. Nothing loads without one. The site then reports `generate_lead` when a form is sent, and `phone_call_click`, `email_click` and `whatsapp_click`; no names, numbers or messages are sent to Google. It also reports the Core Web Vitals of real visits as events named `LCP`, `INP`, `CLS`, `FCP` and `TTFB` (see `src/lib/analytics.ts` for the fields); with GTM, add a GA4 event tag for them in the container. To watch them, build a GA4 exploration of the 75th percentile of `metric_value` per page, or use the Core Web Vitals report in Search Console once there is enough traffic.
- Preview copies stay out of search results: `SITE_NOINDEX=true`, the GitHub Pages build and Vercel preview deployments all send `noindex`.

All three affect the built pages, so rebuild after changing them.

## Testing

- `npm test`: unique slugs and valid categories; every product has photos, a summary, specs and sources; no prices; SEO description lengths; related products; image files and alt text; video thumbnails; gallery photos; clients and industries; form validation (mobile numbers, required fields, enquiry types); the rate limit; unique titles, descriptions, intros and FAQs for every category, range and product, and the canonical address of ranges that duplicate another page.
- `npm run lint` and `npm run build`.
- `npm run check:site -- http://localhost:3000`, with `npm start` running: every page in the sitemap (status, a single h1, heading order, title, unique description, canonical address matching `og:url`, robots meta, Open Graph image, JSON-LD without prices, offers or ratings, alt text, local images only, internal links and #anchors), the legacy and alias redirects, the bare-domain redirect, robots.txt, the 404 status of unknown addresses and the security headers. It exits with code 1 if anything fails.

During development the pages were also checked in headless Chrome at widths from 320 to 1920 px: horizontal overflow, menus, lightbox, gallery filters, video player, and both forms with delivery switched off, switched on and rate limited, and with WhatsApp on and off. Those browser scripts are not part of this project.

## Browser support and accessibility

The site targets WCAG 2.2 level AA. The full audit, with what was tested and what still needs a real device, is in [docs/accessibility-report.md](docs/accessibility-report.md).

**Browsers.** Full design and interactivity need Chrome or Edge 111+, Firefox 111+, or Safari 16.4+ (iOS and iPadOS 16.4+). That is the documented support floor of Next.js 16 and Tailwind CSS 4. Older browsers, including many smart TVs made before 2023, cannot read the main stylesheet, because they do not support CSS cascade layers. For them, a small script in `src/app/layout.tsx` loads `public/legacy.css` instead, which gives a plain single-column page where every link, phone number and form still works. Modern browsers never download that file.

When changing the design, keep to these rules:

- Size things in `rem`, not `px`, so they follow the visitor's text size. On large displays (QHD, 4K, TVs) the root font size is raised in `globals.css`, which scales the whole layout.
- Keep the focus ring from `globals.css`. It sits outside the cascade layers on purpose, so utility classes cannot remove it.
- Every new control needs a visible label, at least a 24 x 24 px target, and must work by keyboard. Do not rely on hover alone.
- Body text needs 4.5:1 contrast with its background; large text, icons and field borders need 3:1.
- Use `.h-viewport` and `.min-h-viewport` instead of `h-screen` or `h-dvh`; they include a fallback for older browsers.
- Wide tables go in a scroll box with `role="region"`, an accessible name and `tabIndex={0}` (see `VariantsTable` in `src/components/sections.tsx`).
- Motion must stop under `prefers-reduced-motion`; the global rule in `globals.css` covers transitions and animations.

## Content rules

Keep to these when editing:

- No invented specifications, certifications, clients, projects, reviews or prices. Every specification on the site comes from the company's own listings.
- Products without a confirmed price show "Request a Quote".
- A certificate appears only after its document has been checked, and only while it is valid.
- Client names and logos are shown for information only, with a note that they imply no endorsement. No logo, testimonial or endorsement without permission, and no Organization structured data for clients.
- WhatsApp appears only once the official number is set.
