# SEO tasks that need the owner

Everything in this file happens outside the code and needs the business owner's accounts, decisions or relationships. None of it has been done yet. The website side is ready for each step.

## 1. At launch: hosting and the domain

| Step | Why | How |
| --- | --- | --- |
| Set `NEXT_PUBLIC_SITE_URL=https://www.lkequipment.in` | Canonical URLs, the sitemap and structured data use it. | Hosting environment variables, then rebuild. |
| Serve every page over HTTPS, and redirect HTTP to HTTPS | Google prefers HTTPS, and one version of each page avoids duplicates. | Vercel and most hosts do both automatically. On a VPS, configure it in the reverse proxy (nginx, Caddy). |
| Point both `lkequipment.in` and `www.lkequipment.in` at the new host | The site redirects the bare domain to www (308) once requests reach it. | DNS at the registrar. Find out first whether IndiaMART or the registrar controls the DNS. |
| Add `Strict-Transport-Security` once HTTPS works on both names | Browsers then never try HTTP. | At the host, for example `max-age=31536000`. |
| Keep the old `.html` addresses redirecting | 49 old pages redirect permanently to their new pages, so existing Google results and links keep working. | Already in `next.config.ts`. Do not remove them for at least a year. |
| Do **not** set `SITE_NOINDEX` on the live site | When set, it hides the site from search engines (meant for previews). | Check the environment variables. |
| Confirm the official phone number (`NEXT_PUBLIC_PHONE`) | The same number must appear on the site, Google Business Profile and directories. The default is an IndiaMART forwarding number. | Content audit, section 4. |

The domain stays the same, so Search Console's change-of-address tool is not needed. If the old site also answered on another address (for example `m.lkequipment.in`), redirect that address to the matching www page.

## 2. Google Search Console

The site is ready: `/sitemap.xml` lists every indexable page (83 pages, with product photos and videos), `/robots.txt` allows crawling and names the sitemap, and every page has a canonical URL.

1. **Verify ownership.** At [search.google.com/search-console](https://search.google.com/search-console), add a **Domain** property for `lkequipment.in` and verify it with the DNS TXT record Google gives you. This covers http, https, www and non-www at once. If DNS access is difficult, add a URL-prefix property for `https://www.lkequipment.in/`, choose the HTML tag method, put the token in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, rebuild and press Verify.
2. **Submit the sitemap.** Sitemaps > enter `sitemap.xml` > Submit. Within a few days the status should read Success with about 83 discovered pages.
3. **Inspect the important pages.** URL Inspection > enter the URL > Test live URL > View tested page. Check that the screenshot and HTML show the content. Start with the home page, the four range pages and the FRP water slides, multiplay systems, rain dance setup and park gym setup pages.
4. **Request indexing** for those pages once, after launch. Do not repeat it daily: it does not speed things up.
5. **Watch the Pages report** (Indexing > Pages) weekly for the first two months. Expect the 49 old `.html` addresses under "Page with redirect": that is correct. The three consolidated subcategory pages (park furniture benches, water park projects, complete park gyms) appear under "Alternate page with proper canonical tag": also correct. Investigate anything under "Not found (404)" or "Server error (5xx)".
6. **Enhancements.** Breadcrumbs should show valid items. **Product snippets will report items as invalid** ("Either offers, review, or aggregateRating should be specified"). This is expected: the products are sold by quotation and have no published reviews, so no price, offer or rating is marked up. Do not add invented values to clear the warning.
7. **Core Web Vitals.** The report fills in once Chrome users generate enough visits (often several weeks). Aim for good LCP, INP and CLS on mobile.
8. **Performance.** After 8 to 12 weeks, filter Queries by "contains: water park", "playground", "gym" and "nagpur" to see which product searches bring impressions and clicks. Pages with many impressions but a low click-through rate need a better title or description. Feed this back into [keyword-map.md](keyword-map.md).
9. **Link Search Console to GA4** (GA4 Admin > Product links > Search Console links), so search queries and enquiries can be compared.

**Bing Webmaster Tools** ([bing.com/webmasters](https://www.bing.com/webmasters)): sign in and use **Import from Google Search Console**, which copies the verified site and sitemap. Bing's index also feeds other search engines and assistants. If importing is not possible, put Bing's token in `NEXT_PUBLIC_BING_SITE_VERIFICATION` and rebuild.

## 3. Google Analytics 4 and enquiry tracking

No analytics was installed before this work. The site now has an optional integration that stays off until an ID is set.

1. Create a GA4 property and a web data stream for `https://www.lkequipment.in`. Copy the Measurement ID (`G-...`).
2. Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` and rebuild. If the company prefers Google Tag Manager, set `NEXT_PUBLIC_GTM_ID` instead and configure GA4 inside the container.
3. In GA4 Admin > Events, mark these as **key events** once they first appear:

| Event | Sent when | Parameters (no personal details) |
| --- | --- | --- |
| `generate_lead` | A quotation request or enquiry is delivered successfully. Failed or switched-off sends are not counted. | `form_type` (quote or enquiry), `enquiry_type`, `product` (slug) |
| `phone_call_click` | Someone taps a phone number. | `page` |
| `whatsapp_click` | Someone opens WhatsApp (only once a WhatsApp number is set). | `page` |
| `email_click` | Someone clicks the email address (only once an email is set). | `page` |

4. Check Reports > Engagement > Events the next day.
5. **Privacy.** The privacy policy updates itself to mention analytics cookies when an ID is set. Google signals and ad personalisation are switched off in the configuration. If the company wants analytics to wait for consent, add a consent banner with Google Consent Mode before setting the ID. Ask a legal adviser how India's Digital Personal Data Protection Act applies.

## 4. Google Business Profile

I could not confirm from public search whether a Google Business Profile exists. The Google map on the contact page searches for "L.K Equipment, Rajat Hills, Amravati Road, Kachimet, Nagpur", which suggests a Maps listing may exist. The owner should check at [business.google.com](https://business.google.com) while signed in with the company's Google account, and must not create a second profile if one exists. If someone else manages it, request access rather than making a new one.

Checklist (owner or authorised manager):

- [ ] **Name:** "L. K. Equipment", exactly as on the website. No keywords added to the name: that breaks Google's guidelines and can get the profile suspended.
- [ ] **Primary category:** the closest available manufacturer category, such as "Playground equipment supplier" or "Manufacturer". **Secondary:** add categories for water park equipment and gym equipment if Google offers matching ones. Choose from Google's list; do not guess.
- [ ] **Address:** 6B, Rajat Hills, Opp. NBSS, Amravati Road, Kachimet, Nagpur 440033, matching the website character for character. Confirm the landmark first (content audit: "Opp. NBSS" or "near NRCC office"), then fix the map pin.
- [ ] **Phone:** the confirmed official number, the same as `NEXT_PUBLIC_PHONE`.
- [ ] **Website:** `https://www.lkequipment.in/`. Optionally add tracking parameters (`?utm_source=google&utm_medium=organic&utm_campaign=gbp`), which do not affect canonical URLs on the site.
- [ ] **Hours:** the real office hours. Then send them to the developer: they can be added to the site's structured data.
- [ ] **Description** (up to 750 characters): what the company makes, for whom and where. A starting point, built only from facts on the site: "L. K. Equipment, Nagpur, manufactures and supplies FRP water slides, aqua play stations, rain dance setups, multiplay playground systems, slides, swings, climbers, outdoor (open gym) equipment and park benches for schools, municipal parks, housing societies, resorts and water parks across India. Water park projects as design only, design and build or turnkey."
- [ ] **Products:** add each range with a photo, a short description and a link to its range page. No prices unless the company publishes them.
- [ ] **Photos:** real photos of the works, the team, fabrication and finished installations. Add new ones regularly.
- [ ] **Reviews:** ask genuine customers after handover, with a direct review link. Reply to every review. Never buy, write or reward reviews, and do not copy the old IndiaMART star ratings anywhere.
- [ ] **Service area:** add the states the company really serves, if the profile shows a service area.

## 5. Consistent listings (citations)

Use the same name, address, phone and website everywhere. One mismatch, for example a different phone number, weakens local rankings.

| Listing | Action |
| --- | --- |
| IndiaMART (existing storefront) | Change the website field to `https://www.lkequipment.in/` and check the address and phone. It already ranks for Nagpur playground and outdoor gym searches, so keep it active. |
| YouTube (@l.kequipmentnagpur5350, and the second channel "Lk Equipment") | Add the website link and address to both channels' About sections. Consider merging them. |
| JustDial, TradeIndia, ExportersIndia | Claim or update existing entries. Do not create duplicates. |
| GeM (Government e-Marketplace, gem.gov.in) | Searches such as "frp bench on gem" and "cast iron bench on gem portal" show government buyers look there. Registering as a seller is a sales decision, but it also gives a trusted listing. |
| Facebook, LinkedIn company page | Create them only if someone will keep them up to date. Then send the URLs to the developer, who will add them to `sameAs` in the structured data. |

## 6. Building links honestly

Good links come from organisations that have a real reason to mention the company. Each item below needs the owner's relationships:

1. **Clients.** Ask schools, builders, resorts and municipal bodies that bought equipment whether their news page or project page can mention the installation and link to the site. A short case study on the company site, with photos and the client's permission, gives them something to link to.
2. **Industry bodies.** The [Indian Association of Amusement Parks and Industries (IAAPI)](https://iaapi.org) represents Indian amusement and water parks and runs a large annual expo in Mumbai. Membership lists and exhibitor directories give relevant links, and the expo reaches water park buyers.
3. **Local business bodies.** The [Vidarbha Industries Association](https://www.viaindia.com) and the Nag Vidarbha Chamber of Commerce in Nagpur. Member directories help local relevance.
4. **Architects and landscape designers** who specify playgrounds and water parks. A partner page or a project credit on their site is a strong, relevant link.
5. **Local press** (for example Lokmat Times, The Hitavada) for genuinely notable projects: a new water park, a large municipal playground.
6. **Suppliers and distributors.** A "where to buy" or partner listing, if the company sells through dealers.

Avoid: bought links, link packages, private blog networks, mass directory submissions, link exchanges, and anchor text stuffed with keywords. These break Google's spam policies and can get the site demoted.

## 7. Details the owner still has to confirm

These also hold back the structured data and local SEO (full list in `docs/content-audit.md`, section 10):

- The official phone number, and a business email.
- Office hours (for Google Business Profile and `openingHours` in the structured data).
- The office landmark and the exact map pin (for `geo` coordinates in the structured data).
- The year established: 2008 or 2009. It must match everywhere.
- Whether the factory address may be published.
- Whether FRP boats are still offered, with details and photos.
