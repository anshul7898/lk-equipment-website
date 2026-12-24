# Content strategy: guides for buyers

The product pages answer "what do you make". Guides answer the questions buyers ask before they are ready to request a quote: how much space they need, which slide suits which visitors, what a tender should specify. Those searches bring in park operators, schools, builders and municipal buyers early, and the guides then link to the products.

**Nothing here has been published.** Each guide needs input from the company's own designers or project team: real site dimensions, real project experience, and photos. Safety, installation and maintenance advice must be checked by qualified company staff, and should refer to the standard the buyer works to (for example IS, EN 1176 or ASTM F1487 for playgrounds), not invent one. Publishing 10 good guides over a year is worth more than 50 generic ones.

## Suggested guides, in priority order

Priority is the likely commercial value of the reader, judged from the keyword research (autocomplete phrases marked AC in [keyword-map.md](keyword-map.md)). It is not based on measured search volume.

| # | Working title | Primary keyword | Secondary keywords | Intent | Links to | What the company must supply |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | How much space and budget does a mini water park need? | mini water park project cost in India (AC) | mini water park design (AC), water park setup | Research before purchase | Mini water park, kids water play setup, turnkey water park, request a quote | Typical area ranges from past projects, what drives cost (pool, filtration, slides), the design process. No price list: explain what changes the price. |
| 2 | Types of FRP water slides, and which suit your visitors | FRP water park slides (AC) | water slide manufacturers in India (AC), GRP water slide (AC) | Research | All FRP water slide pages | Rider age and height guidance used by the design team; which slides suit family resorts versus large parks. |
| 3 | Planning a school playground: equipment list by age group | school playground equipment list (AC) | playground equipment for schools (AC), names with pictures (AC) | Research, list | Multiplay systems, slides, swings, see-saws, climbers | Equipment the company recommends for nursery, primary and secondary ages; space per item; surfacing advice checked by staff. |
| 4 | Open gym equipment names and what each machine works | outdoor gym equipment names (AC), open gym equipment list (AC) | green gym equipment benefits (AC) | Informational | Every outdoor gym product | Photo of each station; how each is used; user limits from the listings. Health claims kept general and modest. |
| 5 | Setting up an open gym in a housing society or municipal park | green gym equipment for parks | open gym equipment price (AC), outdoor gym for society | Commercial research | Park gym setup, walkers, strength stations | Typical station counts for small, medium and large parks; layout examples. |
| 6 | FRP or LLDPE: choosing a multiplay station | multiplay playground equipment (AC) | LLDPE multiplay station, FRP multiplay station | Comparison | Both multiplay product pages, multiplay systems | The team's honest comparison of the two materials, from experience. |
| 7 | Rain dance setup: what you need for a resort or event | rain dance setup cost (AC), rain dance setup manufacturers (AC) | rain dance setup on rent (AC) | Commercial research | Rain dance setup | Pump sizing, area per guest, water use, rental terms if still offered. |
| 8 | Buying playground equipment through a tender or GeM | playground equipment tender | FRP bench on GeM (AC), cast iron bench on GeM portal (AC) | Commercial, B2G | Quality, request a quote, benches | Which specifications tenders usually ask for and how the company answers them. Only add GeM if the company is listed there. |
| 9 | Looking after outdoor playground and gym equipment | maintain outdoor playground equipment | FRP slide repair, powder coat care | Informational, retention | Quality, manufacturing | Inspection and cleaning routine the team recommends, checked by qualified staff. |
| 10 | Water park design: from site plan to 3D walkthrough | water park design | water park layout, water park consultant | Commercial research | Turnkey water park, videos, projects | The design team's process, with renders and walkthrough videos already on the site. |

## Where the guides would live

Add a `/guides` section only when the first two guides are ready, with one page per guide at `/guides/<slug>`, an `Article` schema with the real author and date, and links from the related product and range pages. Add each guide to `src/app/sitemap.ts`. Do not publish a guides index with only one item.

## Content to collect from the owner first

These details would make the existing product and range pages stronger than any new article:

- Photos of finished installations, with the city and the client's permission. Projects with a location are the best local SEO content the site could have, for example "multiplay station installed at a school in [city]", using a real project.
- Typical delivery times and warranty terms (content audit, section 10).
- Which products are made in-house and which are bought in.
- Current certificates.
- Written testimonials from named customers, with their permission. These are never to be invented or paraphrased into reviews.
