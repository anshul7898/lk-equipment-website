# Performance report

Date: 25 December 2026. Covers the performance pass on the L. K. Equipment website: what was measured, what was changed, and what remains.

All figures are **lab measurements** (Lighthouse 13.9.1 in headless Chrome on a MacBook, production build served locally by `next start`). There is no real-user (field) data yet: the site has no analytics ID set, and the domain has not moved to the new site, so neither Chrome UX Report nor Search Console has data for it. Lab figures show what changed; they do not show what visitors experience. Field Core Web Vitals reporting is now built in (see section 3.7) and starts working as soon as an analytics ID is set.

## 1. The site before this work

| Item | Finding |
| --- | --- |
| Framework | Next.js 16.5.3 (App Router, Turbopack), React 19.3.1, Tailwind CSS 4.3.3, TypeScript |
| Rendering | Every page prerendered at build time; Cache Components and partial prefetching on; product routes partly prerendered; revalidate daily |
| Data | Typed files in `src/data/`; no database or API calls during rendering, so no request waterfalls to remove |
| Backend | One Server Action (enquiry forms) with email and webhook delivery, a 10 s webhook timeout and an in-memory rate limit. Nothing to cache: enquiries are private and must never be cached |
| Client JavaScript | 14 small client components; large data files were already imported into them as types only. About 166 KB (compressed) per page, nearly all of it React and the Next.js runtime |
| Dependencies | `next`, `react`, `react-dom`, `nodemailer`, `zod`. None unused, none duplicated |
| Images | 226 WebP photos (27.8 MB at the start), all through `next/image` with AVIF and WebP output; the home hero and product photos were already preloaded |
| Font | Archivo from `next/font/google`: one 90 KB preloaded file carrying the full weight (100 to 900) and width (62 to 125%) ranges |
| Animation | CSS scroll-driven animations and Web Animations, an IntersectionObserver for reveals, reduced motion respected. No animation library and no scroll-position JavaScript, apart from the back-to-top button (throttled with requestAnimationFrame, passive listener) |
| Third parties | Google Maps iframe on `/contact`; YouTube loads only on play; analytics only when configured |
| Hosting | Node.js server intended for production (README); a static GitHub Pages export is what `.github/workflows/pages.yml` deploys today |

### Baseline, phone (Lighthouse mobile: Moto G Power emulation, slow 4G, 4x CPU slowdown; median of 3 runs)

| Page | Score | LCP | TBT | Requests | Transfer | JS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 100 | 1.52 s | 47 ms | 23 | 456 KB | 169 KB |
| Products | 96 | 2.72 s | 31 ms | 27 | 524 KB | 169 KB |
| Projects | 96 | 2.63 s | 113 ms | 63 | 797 KB | 169 KB |
| Manufacturing | 94 | 3.08 s | 25 ms | 21 | 414 KB | 166 KB |
| Contact | 100 | 0.91 s | 24 ms | 34 | 757 KB | **608 KB** |
| Product page (multilane racer) | 93 | 1.51 s | 333 ms | 29 | 406 KB | 176 KB |
| All 18 pages tested | 98.8 average | 1.39 s average | 51 ms average | 480 total | 8,463 KB total | 3,480 KB total |

CLS was 0 on every page. All lab interactions were already under 200 ms with a 4x CPU slowdown (search typing 32 to 56 ms, filter chips 40 to 160 ms, menu 48 to 88 ms, lightbox 40 ms).

### Bottlenecks found

1. `/contact`: the Google map, at the foot of the page, loaded about 600 KB of Google Maps scripts in 16 requests on every visit. The browser's `loading="lazy"` starts frames well over 1,000 px early.
2. `/products` and `/manufacturing`: the largest element on a phone (the first category photo, the workshop photo) was lazy-loaded, so it waited for layout before downloading.
3. `/projects`: in the masonry gallery the top photo of every column after the first is far down the list, so only the first four photos loaded early, while the photos opening columns 2 to 4 waited for lazy loading.
4. The 90 KB font file, preloaded on every page and competing with the main photo.
5. GitHub Pages: no image optimiser, so every device downloaded every photo at the full 1600 px (4.5 MB of photos on `/projects`).
6. Homepage product rail: on every scroll event it set state to a new object, so React re-rendered all 16 cards each frame. It did not show up as jank in the lab, but it is wasted work on slow phones.

## 2. Measuring "after" fairly

While this work was going on, other sessions were editing the same project: a visual redesign (home hero, page intros, phone links), an accessibility pass, and a photo-quality change that re-encoded every photo at quality 90 with sharpening (`public/images` grew from 27.8 MB to 43.3 MB) and set `images.qualities: [90]` in `next.config.ts` (it was 75). Those changes are not part of this work and were left as they are.

So that the figures below show only this work, "after" was measured on an isolated copy: the last commit plus only the performance changes, with the original photos. The other sessions' changes will make pages heavier than the "after" figures here (see section 5).

## 3. What was changed

### 3.1 Contact map: loads as the visitor approaches it

`src/components/lazy-frame.tsx` (new) and `src/components/map-embed.tsx` (new, moved out of `sections.tsx`). The map's frame is created only once its box comes within 200 px of the screen. The box keeps its size from the start (no layout shift); visitors without JavaScript get the frame straight away (`<noscript>`), and the "Open in Google Maps" and "Get directions" links are unchanged. The map lives in its own module because the bundler ships every client component a page imports, whether rendered or not; inside `sections.tsx` it would have added a chunk to every page.

### 3.2 Largest photo loads first

- `/products`: the first category tile loads eagerly at high priority (`CategoryTile` has a new `eager` prop).
- `/manufacturing`: the workshop photo loads eagerly at high priority.
- `/projects` (`gallery-grid.tsx`): photo shapes are known, so the gallery works out which photo opens each column at two, three and four columns, using the same balancing rule as CSS columns, and loads those eagerly. The two phone column tops get high priority. Checked in Chrome at 320, 412, 800, 1024, 1350 and 1920 px: every column top is predicted correctly. After a filter, everything is lazy again.

### 3.3 Font: same letterforms, a third smaller

Archivo is now self-hosted (`src/app/fonts/`, SIL Open Font License) and cut to the ranges the site uses: weights 400 to 800, widths 100 to 125%. The preloaded file went from 90 KB to 59 KB. Glyph outlines were compared at every weight and width the site uses: the largest difference is 1.7 thousandths of an em, under a tenth of a pixel at the largest heading size. Accented letters beyond Western European ones are in a second file that downloads only if such a letter appears (for example, in a name typed into a form). The Arial fallback keeps the metrics `next/font/google` used, so the swap moves text no more than before. Vietnamese is no longer covered (no Vietnamese text on the site; it falls back to the system font). How to rebuild the files is in README.md under Performance.

### 3.4 Product rail

`product-rail.tsx`: the scroll handler updates state only when an arrow button's state actually changes, instead of re-rendering 16 cards on every scroll frame.

### 3.5 GitHub Pages: right-sized photos

`scripts/build-pages.mjs` now saves a copy of every photo at 128, 256, 384, 640, 828 and 1200 px (WebP quality 80, with sharp, which comes with Next.js and is already used by `add-image`). `src/lib/image-loader.ts` points `srcset` at them, and the Pages image widths are set in `next.config.ts`. A copy is never enlarged, and if it would not be smaller than the original, the original is used. This adds about 24 s to the Pages build and 67 MB to `out/` (GitHub Pages allows 1 GB). The Node.js build is unaffected.

### 3.6 Already in good shape, so left alone

- No useMemo, useCallback, memo, useDeferredValue or Web Workers added: no interaction measured over 160 ms at 4x CPU slowdown, and there is no heavy computation to move off the main thread.
- Rendering was already static with daily revalidation. There is no data fetching to parallelise, nothing to stream, and no API responses to cache.
- No dependencies added or removed. The 14 KB `Array.prototype.at` polyfill that Lighthouse flags is part of the Next.js runtime and cannot be configured away.
- Animations already use transform, opacity and CSS scroll timelines and respect reduced motion. Two animations are not composited: the header shadow (only during the first 6 rem of scroll) and the photo frame clip-path reveal. Rewriting them would change how they look, so they were kept.

### 3.7 Field Core Web Vitals reporting

`src/components/web-vitals.tsx` (new) uses `useReportWebVitals` to send LCP, INP, CLS, FCP and TTFB from real visits through the existing analytics helper (`src/lib/analytics.ts`). Only the metric and the page path are sent. The code loads as a separate chunk only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` or `NEXT_PUBLIC_GTM_ID` is set, so it costs nothing otherwise. A first version added 4.8 KB to every page, a `next/dynamic` version 2 KB, and the `React.lazy` version shipped costs nothing. Tested with a GA4 ID set: all five events reach the data layer.

## 4. Before and after (lab)

### Phone (Lighthouse mobile, median of 3 runs)

| Page | Score | LCP | TBT | Requests | Transfer | JS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 100 → 100 | 1.52 → 1.51 s | 47 → 22 ms | 23 → 23 | 456 → 426 KB | 169 → 169 KB |
| Products | 96 → **100** | 2.72 → **1.73 s** | 31 → 16 ms | 27 → 27 | 524 → 494 KB | 169 → 169 KB |
| Projects | 96 → 96 | 2.63 → 2.76 s | 113 → 20 ms | 63 → 63 | 797 → 767 KB | 169 → 170 KB |
| Manufacturing | 94 → **100** | 3.08 → **1.51 s** | 25 → 22 ms | 21 → 21 | 414 → 384 KB | 166 → 167 KB |
| Contact | 100 → 100 | 0.91 → 0.91 s | 24 → 22 ms | 34 → **18** | 757 → **284 KB** | 608 → **171 KB** |
| Product page (multilane racer) | 93 → 100 | 1.51 → 1.51 s | 333 → 24 ms | 29 → 29 | 406 → 376 KB | 176 → 176 KB |
| **All 18 pages** | 98.8 → **99.8** average | 1.39 → **1.22 s** average | 51 → 19 ms average | 480 → **464** | 8,463 → **7,483 KB** (−12%) | 3,480 → **3,046 KB** |

CLS stayed 0 on every page. Font transfer fell from 89 KB to 59 KB on every page. Lab interaction times after the change: search typing 64 ms, chips 32 to 40 ms, menu 48 ms, gallery filter 32 ms, lightbox 32 ms (all well under 200 ms, as before). TBT differences of a few tens of milliseconds between runs are noise.

`/projects` is the exception. The photos at the tops of the columns now start downloading at 67 ms instead of 180 ms, but Lighthouse's simulated LCP stayed near 2.7 s, because it models all 46 photos that Chrome starts loading (about 470 KB) sharing one slow 4G link. See section 5.

### Desktop (Lighthouse desktop, single run)

Average LCP 0.50 → 0.44 s; home 0.75 → 0.49 s, products 0.66 → 0.56 s, projects 0.94 → 0.63 s, manufacturing 0.51 → 0.35 s. On desktop the contact page is short, so the map was still within the first trigger margin; after the margin was tightened to 200 px, desktop `/contact` loads no Google Maps requests. After load, each desktop page fetches about 5 KB more, because the header's Contact link prefetches that page's map loader in the background. That is off the critical path.

### GitHub Pages export (Lighthouse mobile, single run, served without compression)

| Page | Photos before → after | LCP before → after |
| --- | ---: | ---: |
| Home | 517 → 286 KB | 4.95 → 3.38 s |
| Products | 815 → 393 KB | 8.47 → 4.05 s |
| Projects | 4,518 → 742 KB | 18.6 → 6.9 s |
| Product page (FRP multiplay station) | 853 → 156 KB | 5.78 → 3.83 s |
| Manufacturing | 598 → 250 KB | 6.83 → 5.99 s |

Absolute times here are pessimistic because the local static server does not compress (GitHub Pages does). The photo figures compare like with like.

### Checks run on the final code

- `npm test`: 39 of 39 pass. `npm run lint`: clean. TypeScript: clean. `npm run build`: 118 pages.
- `npm run check:site` (titles, descriptions, canonical, headings, JSON-LD, alt text, internal links, 51 legacy redirects, security headers): all checks pass on 83 pages.
- All 83 sitemap pages loaded in Chrome at phone size and scrolled through: no console errors, no failed requests, no broken images. The contact map appears at full height when scrolled to.

## 5. What remains

1. **Photo quality 90 (another session's change).** Re-encoding the originals at quality 90 with sharpening made `public/images` 56% larger, and `images.qualities: [90]` makes every optimised photo heavier than the default 75. This was not measured here because it was still changing. It is a deliberate visual-quality choice; weigh it against page weight. Measure `/projects` and the product pages with and without it before launch. The GitHub Pages copies use quality 80, because quality 90 made downscaled copies heavier than their 1600 px originals.
2. **`/projects` on slow networks.** Chrome starts loading lazy images about 1,250 px (on 4G) to 2,500 px (on slower connections) before they reach the screen, so about 46 photos start at once. Lowering that further would mean rendering the gallery in batches as the visitor scrolls, which changes the page. That was not done without your agreement.
3. **The header's frosted glass** (`backdrop-blur-lg` over 92% white), and the backdrop blurs the redesign is adding to the hero and page intros, re-blur on every scroll frame. That is the most expensive remaining effect on low-end phones. A version without blur on small screens would look almost the same, but that is a design decision.
4. **Blur placeholders** add 26 to 60 KB of uncompressed HTML on photo-heavy pages (less after compression). They are part of the look, so they were kept.
5. **Hosting.** On a Node.js host, `/_next/static` (scripts, styles, fonts) is cached for a year, photos for about a month, and HTML is compressed with gzip. Brotli, HTTP/2 or 3, and a CDN depend on the host: Vercel provides all three; on a VPS, put a CDN or nginx (Brotli plus HTTP/2) in front. GitHub Pages caches everything for 10 minutes and cannot be configured. Neither is set in code.
6. **Field data.** Set an analytics ID to start collecting LCP, INP and CLS from visitors, and check the 75th percentile per page after a few weeks of traffic. Lab tests cannot replace that.
7. **Real devices.** All testing was in emulation. Before launch, check a low-end Android phone on a mobile network: the home hero, `/projects`, a product gallery and both forms.
