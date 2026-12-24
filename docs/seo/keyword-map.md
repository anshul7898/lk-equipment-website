# Keyword research and page mapping

Research date: 24 December 2026.

## How the keywords were chosen, and what is not known

No paid keyword tool (Google Keyword Planner, Ahrefs, Semrush) was available, so **this document contains no search volumes or difficulty scores**. Every keyword here comes from one of these sources:

| Source | What it shows | Marked as |
| --- | --- | --- |
| Google Autocomplete, India locale (`hl=en&gl=in`), queried 24 December 2026 | Phrases people in India actually type. It shows that a query exists, not how often it is searched. | **AC** |
| Google results for the main phrases | Who ranks today: mostly IndiaMART, TradeIndia and ExportersIndia listings, plus a few company sites. The company's own IndiaMART profile already appears for Nagpur playground and outdoor gym searches. | **SERP** |
| The company's catalogue | The products and terms the business genuinely offers. A keyword is only mapped to a page that has matching products. | **Catalogue** |

Before spending on content or ads, check volumes in **Google Keyword Planner** (free with a Google Ads account), then check **Search Console > Performance** about 8 to 12 weeks after launch, which shows the queries the site really appears for.

## What the research found

1. **Local demand is real.** For "playground equipment manufacturer", the first suggestion was "playground equipment manufacturers in nagpur". "open gym equipment nagpur" and "green gym equipment nagpur" also appear. Nagpur rivals named in suggestions include Arihant, Vishwas and Parth Fibrotech.
2. **India-wide phrases use "in india".** Suggestions included "water park equipment manufacturers in india", "water slide manufacturers in india", "outdoor playground equipment manufacturers in india", "frp slide manufacturer india" and "frp boat manufacturers in india". Other cities also appear (Pune, Mumbai, Hyderabad, Bangalore, Delhi, Nashik), so buyers search city by city.
3. **Indian buyers say "open gym" and "green gym"** more than "outdoor fitness". Both terms are now on the outdoor gym pages.
4. **Government buyers search GeM.** "frp bench on gem", "cast iron bench on gem" and "cast iron bench on gem portal" all appear. That points to the Government e-Marketplace as a sales channel (see [owner actions](owner-actions.md)).
5. **Many searches ask for prices** ("water park equipment price list in india", "rain dance setup cost", "mini water park project cost in india", "open gym equipment price"). The site publishes no prices. Its FAQs answer the intent honestly: what the price depends on, and how to get a quotation.
6. **Rental intent exists** for rain dance ("rain dance setup on rent", "...near me"). The rain dance page keeps the listed rental setup "within city". The owner still has to confirm that service is offered (content audit, section 10).
7. **"Names" and "list" searches** ("outdoor gym equipment names", "school playground equipment list", "kids playground equipment names with pictures") are informational. The range pages name every product with a photo, and the outdoor gym FAQ lists the stations by name.

## Page-wise keyword map

Each page has one primary keyword, and no two pages share one. Titles and descriptions were written from this table; `tests/seo.test.ts` fails the build if two pages get the same title or description.

| Page | Primary keyword | Secondary keywords | Search intent | Evidence |
| --- | --- | --- | --- | --- |
| `/` | water park and playground equipment manufacturer in India | L. K. Equipment, water park equipment manufacturer Nagpur, playground equipment manufacturer Nagpur, outdoor gym equipment | Commercial, brand | AC, SERP |
| `/products` | water park, playground and outdoor gym equipment range | play equipment catalogue, FRP play equipment | Commercial (browsing) | Catalogue |
| `/products/water-park-equipment` | water park equipment manufacturer in India | water park equipment suppliers in India, water park equipment for sale, water park equipment Nagpur, water play equipment | Commercial | AC |
| `.../frp-water-slides` | FRP water slide manufacturer in India | FRP water park slides, GRP water slide, water slide manufacturers in India, fiberglass water slides | Commercial | AC |
| `.../multilane-racer-slide` | multilane racer water slide | racer slide, FRP multilane slide | Commercial, product | Catalogue, SERP |
| `.../spiral-tube-slide` | FRP spiral tube water slide | tube slide, enclosed water slide | Commercial, product | Catalogue |
| `.../pendulum-slide` | pendulum water slide | half-pipe water slide | Commercial, product | Catalogue |
| `.../wave-family-slide` | FRP wave and family water slide | family slide, FRP wave slide | Commercial, product | AC ("frp wave slide") |
| `.../slide-tower` | water slide tower | combination water slide | Commercial, product | Catalogue |
| `.../aqua-play-stations` | aqua play station | water play structure, splash pool play equipment | Commercial | AC |
| `.../aqua-multiplay-station` | aqua multiplay station | water multiplay station | Commercial, product | Catalogue |
| `.../kids-water-play-setup` | kids water park equipment | kids water play setup, water play equipment for kids | Commercial, product | AC |
| `.../mini-water-park` | mini water park setup | mini water park design, mini water park project cost in India | Commercial, research | AC |
| `.../turnkey-water-park` | turnkey water park design and construction | water park project, water park setup manufacturer, water park manufacturer in India | Commercial, high value | AC |
| `.../rain-dance-and-water-features` | rain dance and water features | pool water features, mushroom water umbrella | Commercial | Catalogue |
| `.../rain-dance-setup` | rain dance setup manufacturer | rain dance setup installation, rain dance setup cost, rain dance setup on rent | Commercial, transactional | AC |
| `.../mushroom-waterfall-umbrella` | mushroom waterfall umbrella | pool mushroom umbrella | Commercial, product | Catalogue |
| `/products/playground-equipment` | playground equipment manufacturer in Nagpur and in India (the title names both, because "playground equipment manufacturers in nagpur" was the top suggestion) | playground equipment manufacturers in Maharashtra, outdoor playground equipment, school playground equipment, kids playground equipment | Commercial, local | AC |
| `.../multiplay-systems` | multiplay playground equipment manufacturer | multiplay station, playground multiplay station, outdoor playground multiplay station | Commercial | AC |
| `.../frp-multiplay-station` | FRP multiplay station | FRP playground equipment | Commercial, product | AC |
| `.../lldpe-multiplay-station` | LLDPE multiplay station | roto-moulded play station | Commercial, product | Catalogue |
| `.../slides` | FRP playground slides | playground slide manufacturers, FRP slide manufacturer India, FRP slide for kids | Commercial | AC |
| `.../frp-straight-slide` | FRP straight slide for playgrounds | 4 ft, 6 ft, 8 ft and 10 ft slides | Commercial, product | Catalogue |
| `.../slide-with-canopy` | FRP slide with canopy | | Commercial, product | AC |
| `.../swings` | playground swing manufacturer | swing manufacturers in India, garden swing for kids | Commercial | AC |
| `.../see-saws-and-rockers` | playground see-saw | see-saw for kids, rocking boat | Commercial | AC |
| `.../merry-go-rounds` | playground merry-go-round | merry-go-round ride for parks | Commercial | AC |
| `.../climbers` | playground climbers | net climber playground equipment, rainbow climber, dome climber | Commercial | AC |
| `/products/outdoor-gym-equipment` | outdoor gym equipment manufacturer in India | open gym equipment, green gym equipment, open gym equipment Nagpur, outdoor gym equipment list and names | Commercial, local | AC |
| `.../walkers-and-trainers` | outdoor air walker | sky walker, outdoor cross trainer | Commercial | Catalogue, SERP |
| `.../strength-and-mobility` | outdoor gym strength stations | triple twister, surf board, outdoor rower | Commercial | Catalogue |
| `.../park-gym-setup` | open green gym setup for parks | outdoor gym for society, park gym | Commercial, high value | AC |
| `/products/park-furniture` | park bench manufacturer | cast iron bench manufacturers, FRP bench manufacturers, FRP garden bench | Commercial | AC |
| `.../cast-iron-bench` | cast iron park bench | cast iron bench for garden | Commercial, product | AC |
| `.../frp-strip-cast-iron-bench` | FRP strip bench | FRP bench patti | Commercial, product | AC |
| `.../frp-garden-bench` | FRP garden bench | | Commercial, product | AC |
| `/manufacturing` | play equipment manufacturing in Nagpur | FRP fabrication, contract manufacturing | Trust, research | Catalogue |
| `/quality` | play equipment quality checks | tender specifications | Trust | Catalogue |
| `/projects` | water park and playground project photos | installation gallery | Trust, research | Catalogue |
| `/contact` | L. K. Equipment contact, Nagpur | playground equipment Nagpur address | Navigational, local | Catalogue |
| `/request-a-quote` | playground equipment quotation | water park equipment quotation | Transactional | Catalogue |

Other product pages target their own product name (for example "triple twister outdoor gym equipment", "duck merry-go-round"). Those long-tail phrases have little competition and match what a buyer types once they know what they want.

## Pages that hand their keywords to another page

Three subcategory pages repeat another page's content. They stay in the menus for visitors, but tell search engines that another page is the one to rank, through their canonical URL, and are left out of the sitemap:

| Page | Its canonical URL | Why |
| --- | --- | --- |
| `/products/park-furniture/benches` | `/products/park-furniture` | Benches are the only subcategory of park furniture, so both pages list the same three benches. |
| `/products/water-park-equipment/water-park-projects` | `.../water-park-projects/turnkey-water-park` | One product: the project page itself. |
| `/products/outdoor-gym-equipment/park-gym-setups` | `.../park-gym-setups/park-gym-setup` | One product: the park gym page itself. |

The rule is in `subcategoryCanonical()` in `src/data/catalogue.ts`, so it adjusts by itself if products are added.

## Products the brief names but the catalogue does not have

| Keyword | Status |
| --- | --- |
| FRP boats manufacturer | **Not targeted.** The old site has an "FRP boats" page that only held products from other ranges, and no boat details or photos exist. The content audit asks the owner whether FRP paddle boats are still offered. With details and photos, a product page can be added; without them it would be a thin page. |
| Garden equipment | Covered by park furniture and the garden uses listed for swings and benches. There is no separate garden equipment range. |
| Mobile toilet vans | Mentioned on the old home page with no details. Not targeted. |
