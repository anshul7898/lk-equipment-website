# SEO report: L. K. Equipment website

Work done 24 December 2026, on the new Next.js site that is to replace the IndiaMART storefront at www.lkequipment.in.

Related documents:

- [keyword-map.md](keyword-map.md): keyword research and the keyword for each page
- [owner-actions.md](owner-actions.md): everything that needs the owner's accounts or decisions
- [content-strategy.md](content-strategy.md): guides worth writing later (none published)

**What this report can and cannot say.** Every result below was measured on a production build of this project, running locally. The new site is not live yet. So:

- nothing has been submitted to Google or Bing;
- nothing is indexed;
- no real-user (field) Core Web Vitals data exists yet.

PageSpeed Insights could not be run. The live domain still serves the old IndiaMART site, and the public PageSpeed API returned "Quota exceeded" (HTTP 429) without an API key. The lab figures come from Lighthouse 13.9.1 instead, which is the engine PageSpeed Insights uses. No ranking is promised: rankings depend on competition, links and time, which the code cannot control.

## 1. Audit findings

Baseline: the site as it stood before this work, built and crawled locally (86 pages in the sitemap).

**Already in good shape (kept):**

- Every page is server-rendered: all 57 product links are in the HTML without JavaScript.
- One canonical URL per page, a sitemap with product images and videos, and a robots.txt.
- BreadcrumbList and VideoObject structured data.
- Descriptive, unique alt text (215 unique; the 12 empty ones are decorative video thumbnails).
- WebP images through the Next.js optimiser (AVIF and WebP), and real 404 status codes for unknown product addresses.
- 49 old IndiaMART `.html` addresses redirect permanently (308) to the new pages.
- Lighthouse SEO 100 and accessibility 100 on every page tested.

**Problems found:** see the next section.

## 2. Issues found

| # | Issue | Effect | Status |
| --- | --- | --- | --- |
| 1 | Home page h1 was a slogan ("Engineering exciting experiences. Building extraordinary play spaces.") with no description of the business | The strongest on-page signal said nothing about water park or playground equipment | Fixed |
| 2 | Range (subcategory) titles were generic: "Slides: playground equipment", "Swings: playground equipment" | Weak match for real searches such as "FRP slide manufacturer india" | Fixed |
| 3 | Range pages were thin: 121 to 225 words, mostly product names | Little for search engines to rank; risk of being treated as low-value listing pages | Fixed: 207 to 443 words of unique copy, plus FAQs |
| 4 | Category pages had no buying advice and no FAQ | Missed the "price", "how to choose" and "list" searches the research found | Fixed |
| 5 | Three pairs of pages duplicated each other: park furniture and its only range (benches); water park projects and its only product; complete park gyms and its only product | Two URLs competing for the same keyword | Fixed with canonical URLs, and the duplicates left out of the sitemap |
| 6 | Two separate business entities in the structured data (Organization and LocalBusiness), both on the home page | Mixed signals about which entity is the business | Fixed: one LocalBusiness with a stable `@id` |
| 7 | No WebSite structured data or alternate names | Google's site name could show a variant such as "LK Equipment" inconsistently | Fixed |
| 8 | Static page titles were one or two words ("About us", "Quality", "Videos") | Wasted title space | Fixed |
| 9 | The GitHub Pages preview copy was indexable | A second copy of the site could appear in Google | Fixed: previews send `noindex` |
| 10 | No analytics, no conversion tracking, no way to add Search Console verification | Enquiries from search could not be measured | Fixed (switched off until IDs are set) |
| 11 | Bare domain `lkequipment.in` did not redirect to `www` | Two versions of every page | Fixed (308, once DNS points both names at the host) |
| 12 | Image optimiser cached results for 4 hours; `/images` was sent with `max-age=0` | Slower repeat visits and more server work | Fixed: 31 days for optimised images, 30 days for static images |
| 13 | Range and product pages: mobile LCP 3.0 and 3.1 s (lab) | Above Google's 2.5 s "good" threshold | Fixed (see section 13) |
| 14 | Zod validation library in the browser bundle; it triggered a CSP `eval` error (Best Practices 96) | 31 KB extra JavaScript (gzip) on every page with a form | Fixed: validation now runs on the server only |
| 15 | FRP boats, garden equipment and mobile toilet vans are named in the brief, but the catalogue has no products, details or photos for them | A page would be thin | Not targeted (needs the owner, see section 17) |
| 16 | Uppercase URLs (for example `/Products`) return 404 | None in practice: nothing links to them | Left as is |

## 3. Fixes implemented

**Content and on-page**

- New h1 on the home page, the 4 category pages and 9 of the 11 indexable range pages (two were already clear). The category h1s, for example, now read "Water park equipment manufacturer" and "Park and garden bench manufacturer".
- Unique intro copy for every range (14). Buying guides of 3 or 4 points and 2 to 5 FAQs for each of the 4 categories, and FAQs on FRP water slides and multiplay systems.
- New titles and descriptions for every category, range and static page (section 7).
- A "Find equipment by type" block on the home page linking all 14 ranges, so each range is one click from the home page with a descriptive link.
- A short "How ordering works" note on all 57 product pages, built only from statements already on the site: quotation, delivery by road or cargo from Nagpur, installation support.

**Technical and structured data**

- Canonical consolidation of the three duplicate pages, through `subcategoryCanonical()` in `src/data/catalogue.ts`.
- Internal links now point at the canonical page.
- Robots meta with `max-image-preview:large` (lets Google show large product photos), `noindex` on previews, and verification tags for Google and Bing.
- The bare-domain to `www` redirect, plus `/about-us` and `/contact-us` redirects.
- Cache headers.
- One business entity in the structured data, plus WebSite, Product (without offers), and FAQPage.

**Performance**

- The LCP image on range, product and home pages is loaded first.
- The product photo is no longer delayed by a fade-in or by its placeholder.
- About 31 KB less JavaScript on pages with forms.

**Measurement**

- Optional Google Analytics 4 or Google Tag Manager.
- Conversion events for forms, phone, email and WhatsApp, with no personal data in them.
- A privacy policy sentence that appears only when analytics is switched on.

**Checks that keep it this way**

- `tests/seo.test.ts` (11 tests): unique titles, descriptions, intros and FAQs; length limits; no prices in category copy; the canonical rule.
- `scripts/check-site.mjs` now fails on:
  - duplicate descriptions;
  - `og:url` not matching the canonical;
  - a missing `max-image-preview`;
  - any price, offer or rating in the structured data;
  - linked pages that are neither in the sitemap nor canonicalised to a page that is.

  It also tests the bare-domain redirect.

Nothing that worked before was removed: no URL changed, no product slug was renamed, and every old redirect still works.

## 4. Keyword research results

No paid keyword tool was available, so there are **no search volumes in this work**. Keywords come from:

- Google Autocomplete for India (it shows that a phrase is searched, not how often);
- the current Google results;
- the catalogue itself.

Main findings (details and sources in [keyword-map.md](keyword-map.md)):

1. **Local demand:** "playground equipment manufacturers in nagpur" was the first suggestion for "playground equipment manufacturer". "open gym equipment nagpur" and "green gym equipment nagpur" also appear.
2. **India-wide searches** say "in india": "water park equipment manufacturers in india", "frp slide manufacturer india", "water slide manufacturers in india".
3. **Indian buyers say "open gym" and "green gym"** for outdoor fitness equipment.
4. **Government buyers search the GeM portal:** "frp bench on gem", "cast iron bench on gem portal".
5. **Many searches ask for prices.** The site answers with what a price depends on and how to get a quotation, and publishes no prices.
6. **The results pages are dominated by IndiaMART and TradeIndia listings.** The company's own IndiaMART profile already ranks for Nagpur searches, so it should stay active and link to the new site.

## 5. Keyword mapping

Each page has one primary keyword; no two pages share one. The full table is in [keyword-map.md](keyword-map.md). In short:

| Page type | Targets |
| --- | --- |
| Home | water park and playground equipment manufacturer in India (h1 adds Nagpur) |
| Categories | "[range] manufacturer in India"; playground adds Nagpur because of the local demand |
| Ranges | the product family plus "manufacturer" or the main variants, for example "FRP water slide manufacturer in India" or "Playground swing manufacturer: 2 to 6 seater swings" |
| Products | the product name and its main specification (long-tail, for example "FRP straight slide for playgrounds, 4 to 10 ft") |
| Contact, about | brand and Nagpur location |

## 6. Pages optimised

| Page type | Pages | What changed |
| --- | --- | --- |
| Home | 1 | Title, description, h1, structured data, LCP image priority, links to all 14 ranges |
| Category | 4 | Title, description, h1, buying guide, FAQs with FAQPage data, links only to canonical ranges |
| Range (subcategory) | 14 (11 indexable) | Title, description, h1, unique intro, FAQs on 2, canonical URL, first photo loaded first, sibling and category links |
| Product | 57 | Shared Product data (one `@id`, material, manufacturer reference), ordering note, faster main photo; 3 titles improved |
| Static pages | 9 | Titles on products, about, contact, manufacturing, quality, projects, videos, clients and request-a-quote; h1 on products, manufacturing and videos; contact uses the single business entity |
| Privacy policy | 1 | Analytics paragraph, shown only when analytics is on |

Word counts of the main content, before and after:

| Page | h1 before | h1 after | Words before | Words after |
| --- | --- | --- | --- | --- |
| `/` | Engineering exciting experiences. Building extraordinary play spaces. | Water park and playground equipment manufacturer in Nagpur, India | 1017 | 1061 |
| `/products` | Our product range | Water park, playground and outdoor gym equipment | 1492 | 1504 |
| `/products/water-park-equipment` | Water park equipment | Water park equipment manufacturer | 448 | 844 |
| `/products/playground-equipment` | Playground equipment | Playground equipment manufacturer | 916 | 1311 |
| `/products/outdoor-gym-equipment` | Outdoor gym equipment | Outdoor gym equipment manufacturer | 341 | 664 |
| `/products/park-furniture` | Park furniture | Park and garden bench manufacturer | 144 | 312 |
| `/products/water-park-equipment/frp-water-slides` | FRP water slides | FRP water slides for water parks and resorts | 173 | 391 |
| `/products/water-park-equipment/aqua-play-stations` | Aqua play stations | Aqua play stations and kids water play equipment | 138 | 237 |
| `/products/water-park-equipment/rain-dance-and-water-features` | Rain dance and water features | Rain dance setups and water features | 121 | 207 |
| `/products/playground-equipment/multiplay-systems` | Multiplay systems | Multiplay systems for parks and schools | 225 | 443 |
| `/products/playground-equipment/slides` | Slides | Playground slides | 169 | 277 |
| `/products/playground-equipment/swings` | Swings | Playground swings | 162 | 247 |
| `/products/playground-equipment/see-saws-and-rockers` | See-saws and rockers | See-saws and rocking boats | 143 | 211 |
| `/products/playground-equipment/merry-go-rounds` | Merry-go-rounds | Merry-go-rounds | 179 | 258 |
| `/products/playground-equipment/climbers` | Climbers | Playground climbers | 199 | 282 |
| `/products/outdoor-gym-equipment/walkers-and-trainers` | Walkers and cross trainers | Air walkers and cross trainers | 133 | 213 |
| `/products/outdoor-gym-equipment/strength-and-mobility` | Strength and mobility stations | Strength and mobility stations | 153 | 228 |
| `/request-a-quote` | Request a quote | Request a quote | 118 | 118 |
| `/contact` | Contact us | Contact us | 120 | 120 |
| `/about` | About L. K. Equipment | About L. K. Equipment | 420 | 420 |
| `/manufacturing` | Manufacturing | Manufacturing in Nagpur | 353 | 355 |
| `/quality` | Quality | Quality | 317 | 317 |
| `/projects` | Projects and gallery | Projects and gallery | 123 | 833 |
| `/videos` | Videos | Equipment and project videos | 465 | 466 |
| `/clients` | Clients and industries | Clients and industries | 348 | 348 |
| `/privacy-policy` | Privacy policy | Privacy policy | 439 | 439 |

The three consolidated ranges are not listed: they left the sitemap. Word counts cover the `<main>` element without forms.

The visual redesign of the site, made in parallel by another session, also changed several of these pages. The `/projects` word count, for example, grew because of the redesign, not this work.

## 7. Metadata changes

Every title ends in " | L. K. Equipment", left out below. Title widths were measured in pixels (Arial 20 px, as Google renders them). On all 83 pages, the part before the site name is at most 533 px wide (the home page title), so it shows in full in Google's roughly 600 px title space. The full table of descriptions is in the code (`seoDescription` in `src/data/catalogue.ts`, and `metadata` in each page). `tests/seo.test.ts` keeps them unique and within 70 to 160 characters.

| Page | Title before | Title after |
| --- | --- | --- |
| `/` | Water park and playground equipment manufacturer in Nagpur | Water park and playground equipment manufacturer in India |
| `/products` | Water park, playground and outdoor gym equipment | Water park, playground and outdoor gym equipment range |
| `/products/water-park-equipment` | Water park equipment manufacturer in Nagpur, India | Water park equipment manufacturer in India |
| `/products/playground-equipment` | Playground equipment manufacturer in Nagpur, India | Playground equipment manufacturer in Nagpur, India |
| `/products/outdoor-gym-equipment` | Outdoor gym equipment manufacturer in Nagpur, India | Outdoor and open gym equipment manufacturer in India |
| `/products/park-furniture` | Park and garden bench manufacturer in Nagpur | Park bench manufacturer: cast iron and FRP benches |
| `/products/water-park-equipment/frp-water-slides` | FRP water slides: water park equipment | FRP water slide manufacturer in India |
| `/products/water-park-equipment/aqua-play-stations` | Aqua play stations: water park equipment | Aqua play stations for pools and water parks |
| `/products/water-park-equipment/rain-dance-and-water-features` | Rain dance and water features: water park equipment | Rain dance and water features for pools and resorts |
| `/products/playground-equipment/multiplay-systems` | Multiplay systems: playground equipment | Multiplay playground equipment manufacturer |
| `/products/playground-equipment/slides` | Slides: playground equipment | FRP playground slides: straight, spiral and wave |
| `/products/playground-equipment/swings` | Swings: playground equipment | Playground swing manufacturer: 2 to 6 seater swings |
| `/products/playground-equipment/see-saws-and-rockers` | See-saws and rockers: playground equipment | Playground see-saws and rocking boats |
| `/products/playground-equipment/merry-go-rounds` | Merry-go-rounds: playground equipment | Playground merry-go-rounds: 4 and 6 seater |
| `/products/playground-equipment/climbers` | Climbers: playground equipment | Playground climbers: rainbow, dome, net and ring |
| `/products/outdoor-gym-equipment/walkers-and-trainers` | Walkers and cross trainers: outdoor gym equipment | Outdoor air walkers and cross trainers |
| `/products/outdoor-gym-equipment/strength-and-mobility` | Outdoor gym strength and mobility stations | Outdoor gym strength and mobility stations |
| `/request-a-quote` | Request a quote | Request a quote for playground and water park equipment |
| `/contact` | Contact us | Contact us: playground equipment manufacturer in Nagpur |
| `/about` | About us | About us: play and water park equipment maker, Nagpur |
| `/manufacturing` | Manufacturing | Manufacturing in Nagpur: FRP, steel and LLDPE equipment |
| `/quality` | Quality | Quality checks for play and water park equipment |
| `/projects` | Projects and gallery | Projects: water park and playground installation photos |
| `/videos` | Videos | Videos: water park designs and playground equipment |
| `/clients` | Clients and industries | Clients: schools, municipal parks, resorts and townships |
| `/privacy-policy` | Privacy policy | Privacy policy |

Three product titles changed:

- rain dance setup: "Rain dance setup manufacturer and installer"
- FRP straight slide: "FRP straight slide for playgrounds, 4 to 10 ft"
- park gym setup: "Open green gym setup for parks and societies"

The other 54 product titles were already specific and were kept.

## 8. Technical SEO changes

| Area | Now |
| --- | --- |
| Canonical URLs | Absolute, on every page, equal to `og:url`. Three duplicate ranges point at the page that ranks. |
| Robots meta | `index, follow`, and for Googlebot `max-image-preview:large, max-snippet:-1, max-video-preview:-1`. `noindex, follow` on previews: `SITE_NOINDEX=true`, the GitHub Pages build and Vercel preview deployments. Checked on the GitHub Pages export: all 88 HTML files carry `noindex, follow`. |
| Redirects | 49 old `.html` pages and 2 aliases (308). The bare domain goes to `www` (308) when `NEXT_PUBLIC_SITE_URL` starts with `www.` |
| Status codes | Unknown product addresses return 404 (checked by the crawler). |
| Rendering | All content and links are in the server HTML. 118 pages prerendered at build time. |
| Caching | Optimised images 31 days; `/images` and `/og` 30 days with stale-while-revalidate. |
| Security headers | Unchanged. The Content Security Policy now allows Google Analytics and Tag Manager only when their IDs are set. |
| Verification | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION` add the meta tags. |
| Analytics | GA4 or GTM loads after the page is interactive. Google signals and ad personalisation are switched off. |

## 9. Structured data

| Type | Where | Notes |
| --- | --- | --- |
| LocalBusiness | Home, about, contact | One entity, `@id` `https://www.lkequipment.in/#organization`. It carries: name and alternate names; logo; address; telephone; GSTIN as `taxID`; founding year; India as service area; a sales contact point; the YouTube channel; and the product ranges as `knowsAbout`. No opening hours or coordinates: they are not confirmed. |
| WebSite | Home | `@id` `/#website`, publisher is the business, alternate names for Google's site name. |
| BreadcrumbList | Every page below home | Unchanged. |
| Product | 57 product pages | Name, description, images, category, material, brand, manufacturer (reference to the business), specifications. **No offers, price, rating or reviews**: products are sold by quotation and there are no published reviews. Search Console will list these as "Product snippets: missing offers, review or aggregateRating". That is expected; do not add invented values. |
| FAQPage | 4 categories and 2 ranges | Matches the questions shown on the page. Google shows FAQ rich results only for a few government and health sites, so the benefit is clarity for other search engines and AI assistants. |
| VideoObject | Videos page | Unchanged (12 videos). |

All blocks parse as JSON. The crawler fails the build check if any block contains `offers`, `aggregateRating`, `review`, `price` or `priceCurrency`. External validators (Rich Results Test, Schema Markup Validator) need a public URL, so run them after launch (owner actions, section 2).

## 10. Sitemap and robots.txt

- `/sitemap.xml`: 83 pages (was 86, after dropping the three canonicalised duplicates), with 245 image entries and 12 video entries. Range pages now have priority 0.8.
- `/robots.txt`: allows everything and names the sitemap. Previews are kept out of search with `noindex` rather than `Disallow`: Google must crawl a page to see its `noindex`, and a blocked URL can still be indexed from links. robots.txt is not access control; nothing private is on the site.

## 11. Image SEO

- 226 photos as WebP, served in AVIF or WebP at the right size for each screen.
- Every content photo has unique alt text that describes the product; decorative images use empty alt text.
- Product photos are listed in the sitemap.
- Every page has an Open Graph image: a product photo on product, range and category pages, a page photo on about, projects and videos, and the company image (1200 x 630) by default.
- `max-image-preview:large` allows large previews in Google Images and Discover.
- File names are descriptive (for example `multilane-racer-slide-1.webp`).

## 12. Local SEO

- **On the site:** name, address and phone are identical on the contact page, footer and structured data. The address in the structured data is "6B, Rajat Hills, Opp. NBSS, Amravati Road, Kachimet, Nagpur 440033".
- **Nagpur and India targeting together:**
  - the home h1 says "in Nagpur, India";
  - the playground category title names Nagpur;
  - the contact and about titles name Nagpur;
  - the category and range copy says the equipment is supplied from Nagpur to sites across India;
  - the structured data names India as the area served.
- **No city pages** were created: the brief rules out pages made only to target keywords, and the company has no city-specific content to support them.
- **Google Business Profile:** I could not confirm from public search whether a profile exists. The checklist, including how to avoid a duplicate profile, is in [owner-actions.md](owner-actions.md), section 4.
- **Phone number:** the default number is an IndiaMART forwarding number. The official number must be confirmed and used everywhere (owner actions, section 1).

## 13. Performance results

Lighthouse 13.9.1, mobile (Moto G Power emulation, simulated slow 4G and 4x CPU slowdown) and desktop presets, against a local production server. The "after" run was made on 25 December 2026 on the final code, including the later change of the scroll animations to JavaScript. The image optimiser cache was warmed first, as it would be on a live site after the first visit. Lab results vary by a few points between runs.

| Page | Device | LCP before | LCP after | CLS before / after | TBT before / after |
| --- | --- | --- | --- | --- | --- |
| `/` | mobile | 1.8 s | **1.5 s** | 0 / 0 | 40 ms / 50 ms |
| `/products/water-park-equipment` | mobile | 1.0 s | **0.9 s** | 0 / 0 | 110 ms / 20 ms |
| `…/frp-water-slides` | mobile | 3.0 s | **0.9 s** | 0 / 0 | 40 ms / 30 ms |
| `…/multilane-racer-slide` | mobile | 3.1 s | **1.5 s** | 0 / 0 | 40 ms / 20 ms |
| `/contact` | mobile | 0.9 s | **0.9 s** | 0 / 0 | 20 ms / 30 ms |
| `/` | desktop | 0.7 s | **0.5 s** | 0 / 0 | 250 ms / 0 ms |
| `/products/water-park-equipment` | desktop | 0.3 s | **0.6 s** | 0 / 0 | 0 ms / 0 ms |
| `…/frp-water-slides` | desktop | 0.7 s | **0.5 s** | 0 / 0 | 0 ms / 0 ms |
| `…/multilane-racer-slide` | desktop | 0.5 s | **0.4 s** | 0 / 0 | 0 ms / 0 ms |
| `/contact` | desktop | 0.2 s | **0.3 s** | 0 / 0 | 0 ms / 0 ms |

Every result is within Google's "good" thresholds: LCP up to 2.5 s, CLS up to 0.1. Two figures rose slightly and stay well inside them: home mobile TBT (40 to 50 ms) and desktop category LCP (0.3 to 0.6 s). The "before" run predates the visual redesign that was made at the same time, so the "after" figures include its effects as well as this work.

INP cannot be measured in a lab test. Total Blocking Time (TBT) stands in for it, and it is low everywhere, under 200 ms. Real INP comes from the Core Web Vitals report in Search Console once there is traffic.

What changed the numbers:

- **Range pages:** the first product photo, the largest thing on screen, was lazy-loaded. It now loads eagerly with high priority.
- **Product pages:** two things delayed the paint of the main photo:
  - a fade-in animation;
  - Next.js's blur placeholder. It is a background that fills the whole frame, larger than the photo itself, and it repainted after the JavaScript loaded, so Lighthouse tied LCP to the scripts.

  Both now apply only after the visitor changes photo, or are not needed: the gallery already draws its own blurred backdrop.
- **Home and pages with forms:** the hero image now has high priority, and the validation library left the browser bundle (from 226 KB to 195 KB of JavaScript, gzip).

## 14. Lighthouse and PageSpeed Insights scores

| Page | Device | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- | --- |
| `/` | mobile | 98 → **100** | 100 → **100** | 96 → **100** | 100 → **100** |
| `/products/water-park-equipment` | mobile | 99 → **100** | 100 → **100** | 100 → **100** | 100 → **100** |
| `…/frp-water-slides` | mobile | 94 → **100** | 100 → **100** | 100 → **100** | 100 → **100** |
| `…/multilane-racer-slide` | mobile | 94 → **100** | 100 → **100** | 96 → **100** | 100 → **100** |
| `/contact` | mobile | 100 → **100** | 100 → **100** | 96 → **100** | 100 → **100** |
| `/` | desktop | 90 → **100** | 100 → **100** | 96 → **100** | 100 → **100** |
| `/products/water-park-equipment` | desktop | 100 → **100** | 100 → **100** | 100 → **100** | 100 → **100** |
| `…/frp-water-slides` | desktop | 100 → **100** | 100 → **100** | 100 → **100** | 100 → **100** |
| `…/multilane-racer-slide` | desktop | 100 → **100** | 100 → **100** | 96 → **100** | 100 → **100** |
| `/contact` | desktop | 100 → **100** | 100 → **100** | 96 → **100** | 100 → **100** |

**PageSpeed Insights:** not run. The PageSpeed API refused the request ("Quota exceeded", HTTP 429), and the new site is not on a public URL yet. After launch, run [pagespeed.web.dev](https://pagespeed.web.dev) on the five pages above. Its field data section fills in once Chrome users have visited enough.

## 15. Search Console readiness

| Item | State |
| --- | --- |
| Verification | Ready: DNS record (preferred, no code), or the HTML tag through `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`. Bing: import from Search Console, or `NEXT_PUBLIC_BING_SITE_VERIFICATION`. |
| Sitemap | `/sitemap.xml`, 83 pages, named in robots.txt. **Not submitted**: needs the owner's Google account. |
| Indexing | Every sitemap page returns 200, is `index, follow` and is self-canonical. The three consolidated pages will appear as "Alternate page with proper canonical tag"; the old `.html` pages as "Page with redirect". Both are correct. |
| Conversion measurement | `generate_lead`, `phone_call_click`, `email_click` and `whatsapp_click` events, ready to mark as key events in GA4. Tested in Chrome on a build with a test Tag Manager ID (requests to Google blocked) and delivery to a local webhook: a phone tap sent `phone_call_click` with only the page path; a quotation request sent `generate_lead` with `form_type: quote` and the product slug; a contact enquiry sent `form_type: enquiry` and `enquiry_type: playground`. No name, number or message reached the data layer, and the Content Security Policy raised no errors. |
| Monitoring | Steps for watching queries, pages and Core Web Vitals in [owner-actions.md](owner-actions.md), section 2 |

## 16. Remaining issues

1. **The site is not live.** Every result here is from a local build. Measure again on the real host after launch: server speed, CDN and HTTPS all affect LCP.
2. **The phone number is not confirmed** (an IndiaMART forwarding number by default). Name, address and phone consistency depends on it.
3. **Unconfirmed facts in existing copy.** Existing pages say equipment is "made at our works in Nagpur", while the old profile also says some products are "procured from trusted vendors". The founding year is 2008 on the old desktop profile and 2009 on the mobile one; the site and its structured data use 2008. The content audit (section 10) asks the owner to confirm both. The new range and category copy says "supplied from Nagpur" rather than claiming in-house manufacture.
4. **Product snippets** in Search Console will report missing offers or reviews. This is expected and correct for quote-only products.
5. **FRP boats, garden equipment and mobile toilet vans** are not on the site. Pages need real product details and photos first.
6. **No opening hours or map coordinates** in the structured data, until confirmed.
7. **The existing GitHub Pages preview** was deployed before this work and is still indexable. The next deployment carries `noindex`: a local `npm run build:pages` with the final code marks every exported page that way.
8. **Scroll animations:** sections below the fold fade in once they are scrolled to. Their text is in the HTML from the start, so search engines read it either way. Content on screen when the page opens is never hidden, and the main product grid on range pages does not animate at all.
9. **One 67 KB stylesheet** blocks rendering for about 150 ms on slow connections. Splitting it is not worth the complexity at the current scores.

## 17. Recommendations that need the client

All of these are in [owner-actions.md](owner-actions.md) with step-by-step instructions:

1. Confirm the official phone number, email, office hours, map pin and founding year.
2. At launch, set `NEXT_PUBLIC_SITE_URL=https://www.lkequipment.in` and point both `lkequipment.in` and `www.lkequipment.in` at the new host. Then confirm HTTPS and add HSTS.
3. Verify the domain in Google Search Console, submit `sitemap.xml`, and inspect the key pages. Then import the site into Bing Webmaster Tools.
4. Create GA4 (or GTM), set the ID, and mark the four events as key events. Decide whether a consent banner is wanted first.
5. Find out whether a Google Business Profile exists. Claim or update it; never create a second one. Ask genuine customers for reviews.
6. Update the website link and details on IndiaMART, YouTube, JustDial, TradeIndia and ExportersIndia. Consider a GeM seller listing.
7. Earn links honestly: clients' project pages, IAAPI, the Vidarbha Industries Association, architects and local press. No bought links.
8. Provide project photos, case studies with client permission, and details for any new ranges (for example FRP boats). Then write the guides in [content-strategy.md](content-strategy.md).
9. After 8 to 12 weeks, review Search Console queries and update titles where impressions are high but clicks are low.
