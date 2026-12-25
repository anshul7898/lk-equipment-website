# Content audit: www.lkequipment.in

This document records what the new website takes from the current L. K. Equipment website, what it leaves out and why, and what the owner needs to confirm before launch. The current site was captured on 24 December 2026.

Sections 10 and 11 are the owner's to-do list.

The counts below are from the old site. The printed product catalogue later added 15 product pages, 3 subcategories and 167 model pictures; that work, and the questions it raises, are in [catalogue-audit.md](catalogue-audit.md).

## At a glance

| Item | Count |
| --- | --- |
| Product ranges (categories) | 4 |
| Subcategories | 14 |
| Product pages | 57 |
| Legacy URLs redirected | 49 |
| Image sets (products and gallery) | 59 |
| Images in those sets | 212 |
| Site photos (office, workshop) | 2 |
| Video thumbnails | 12 |
| Photos on the Projects page | 60 |
| Design renders on the Projects page | 6 |
| Videos | 12 |
| Client names (to confirm) | 35 |

## 1. Sources

| Source | What was collected |
| --- | --- |
| www.lkequipment.in (hosted by IndiaMART) | 49 pages: home, company profile, quality, photos, "Original pics at site", corporate video, testimonial, enquiry, franchisee, sitemap and 39 product catalogue pages. The catalogue pages hold 149 product listings. |
| Images linked from those pages | 585 image files, which come down to 319 distinct photographs once copies of the same photo at different sizes are merged. |
| "PDFImage" brochure pages | 1,170 more images attached to the product listings. The sample checked (the eight attached to the Mini Multiple Station listing) are brochure pages with SR-MP model codes and the footer www.spectrumwaterrides.com. None were downloaded or used. |
| YouTube | The channels "L.K Equipment Nagpur" (@l.kequipmentnagpur5350) and "Lk Equipment", and the videos embedded in product listings. |

Nothing is hotlinked: every image on the new site is a local WebP copy in `public/images/`.

## 2. Pages: old to new

The new site has these pages: Home, Products (4 ranges, 14 subcategories, 57 product pages), Request a quote, Contact, About, Manufacturing, Quality, Projects, Videos, Clients and industries, Privacy policy and a Page not found page.

Every old address redirects permanently (308) to the closest new page, so existing links and search results keep working:

| Old page | Now redirects to |
| --- | --- |
| `/index.html` | `/` |
| `/profile.html`, `/testimonial.html` | `/about` |
| `/quality.html` | `/quality` |
| `/enquiry.html` | `/contact` |
| `/corporate-video.html` | `/videos` |
| `/photos.html`, `/original-pics-at-site.html` | `/projects` |
| `/franchisee.html` | `/contact?type=distribution` |
| `/sitemap.html`, `/new-items.html` | `/products` |
| `/water-park-equipment.html`, `/water-park.html` | `/products/water-park-equipment` |
| `/water-park-slides.html` | `/products/water-park-equipment/frp-water-slides` |
| `/water-multiple-station.html` | `/products/water-park-equipment/aqua-play-stations` |
| `/amusement-park.html`, `/mini-water-park.html` | `/products/water-park-equipment/aqua-play-stations/mini-water-park` |
| `/rain-dance.html`, `/rain-dance-setup-and-installation-service.html` | `/products/water-park-equipment/rain-dance-and-water-features/rain-dance-setup` |
| `/swimming-pool.html` | `/products/water-park-equipment/rain-dance-and-water-features/mushroom-waterfall-umbrella` |
| `/playground-equipment.html`, `/play-ground-equipment.html`, `/children-playground-equipment.html`, `/outdoor-playground-equipment.html` | `/products/playground-equipment` |
| `/children-park-equipment.html`, `/kids-playstation.html`, `/multiplay-playground-equipment.html`, `/play-stations.html` | `/products/playground-equipment/multiplay-systems` |
| `/lldpe-multiplay-station.html` | `/products/playground-equipment/multiplay-systems/lldpe-multiplay-station` |
| `/watching-tower-machines.html` | `/products/playground-equipment/multiplay-systems/swing-with-slide` |
| `/playground-slide.html` | `/products/playground-equipment/slides` |
| `/frp-playground-slide.html` | `/products/playground-equipment/slides/frp-straight-slide` |
| `/playground-swing.html`, `/frp-dustbin.html` | `/products/playground-equipment/swings` |
| `/see-saw.html` | `/products/playground-equipment/see-saws-and-rockers` |
| `/merry-go-round.html` | `/products/playground-equipment/merry-go-rounds` |
| `/playground-climber.html` | `/products/playground-equipment/climbers` |
| `/net-climber.html` | `/products/playground-equipment/climbers/net-climber` |
| `/green-outdoor-gym.html`, `/open-green-gym-equipment.html`, `/open-gym-equipment.html`, `/outdoor-fitness-and-gym-equipment.html`, `/outdoor-green-gym-equipment.html`, `/outdoor-physical-fitness-exercise-range.html` | `/products/outdoor-gym-equipment` |
| `/playground-bench.html` | `/products/park-furniture/benches` |
| `/cast-iron-bench.html`, `/fibre-reinforced-plastic-boat.html` | `/products/park-furniture/benches/cast-iron-bench` |
| `/garden-benches.html` | `/products/park-furniture/benches/frp-strip-cast-iron-bench` |
| `/park-garden-bench.html` | `/products/park-furniture/benches/frp-garden-bench` |

The old testimonial page has IndiaMART star ratings (3.7 out of 5 from 20 ratings) but no written reviews, so the new site has no testimonials section.

## 3. Business details

| Detail | Used on the new site | Source and status |
| --- | --- | --- |
| Year established | 2008 | The desktop profile says 2008; the mobile profile says 2009. Confirm. |
| Legal form | Partnership firm | Profile |
| Managing Director and CEO | Akash Lalwani | Profile |
| GSTIN | 27AADFL7166R1ZI | Profile (GST registered 1 July 2017) |
| Team size | 26 to 50 people | Profile |
| Premises | 20,000 sq ft, with units for manufacturing, quality checking, warehousing and administration | Profile |
| Team | Architects, designers, quality controllers, R&D staff, skilled and semi-skilled workers | Profile |
| Quality checks | Durability, safe usage, strength, comfort level | Quality page and profile |
| Office | 6B, Rajat Hills, Opp. NBSS, Amravati Road, Kachimet, Nagpur 440033 | One page says "Opp. NBSS", another "near NRCC office". Confirm the landmark and the map pin. |
| Factory | Wanjra Layout, Kamptee Road, Pilli Nadi, Nagpur | Enquiry page, where it is labelled "Factory". Confirm it may be published. |
| Dispatch | By road or cargo, customised packaging | Profile |
| Email | Not shown | None is published on the current site. |
| WhatsApp | Not shown | None is published on the current site. |

Read but not used: annual turnover (Rs 1.5 to 5 crore) and banker, which a buyer does not need; payment terms (cash, cheque); delivery time (7 to 15 days), which depends on the order; the "ultra modern laboratory" claim, which nothing else on the site supports; and the mentor, Mr. Ashfaque Khan (see section 10).

## 4. Phone numbers

| Number | Where it appears | Notes |
| --- | --- | --- |
| +91 79427 87662 | Every page of the current site | An IndiaMART call-forwarding number, not a direct line. Used as the default for every Call button. |
| +91 80489 77892 | Search engine snapshots of the site | Also a virtual number. Not used. |

The current site publishes no direct mobile, landline, email or WhatsApp number. The official number has to come from the owner. A forwarding number tied to an IndiaMART subscription may stop working if that service ends, so a number the company controls is safer. Set it with `NEXT_PUBLIC_PHONE` (see `.env.example`).

## 5. Products

The 149 listings repeat many products under different names on different pages. They were merged into 57 products in 4 ranges and 14 subcategories.

**What a product page shows.** Only details stated in the company's own listings. Where a value describes one listed model rather than the whole range, the label says so, for example "Listed size" or "Age group (listed)". Sizes, colours and layouts are described as customisable only where the listing says so.

**What was left out.**

- Prices and "Ask for price". Every product shows Request a Quote instead. Some listed prices could not be right in any case: Rs 3,500 and Rs 6,000 for water slides, and "Rs 25 Lakh/Hour".
- Minimum order quantities, brand fields, IndiaMART boilerplate fields and certification claims (see section 9).
- Values that contradict each other, such as the triple twister's main pipe (100 mm on one listing, 127 mm on another), and differing age ranges and seat counts.
- Descriptions that belong to other products: "Outdoor Playground Multiplay Station" describes a worm and wheel; "Outdoor Multi Function Fitness Station" names "DM Fitness" and the brand OLYMPIC; "Kids Playground Slide" describes a pony see-saw; "Fun Riders" has copied text; "Air Walker" gives the brand "Kidsplay"; "Wave LLDP Roto Slide" mentions an elephant shape; "4 FT TINI Mini Slide" carries boomerang water slide text; "Spider Climber" has loop ring text; "Two Seater See Saw" is described as a rocking boat.
- Specification values that do not fit the products: 2.2 kW / 380 V on a merry-go-round, "LLDP" expanded as "Link Layer Discovery Protocol", inflatable blower kits, a telemetric receiver, "Pun Out", and heights of 12.6 m and 3.8 m.
- "Safe Play Area L75/W75/H25" on the "Multiplay System" and "Sit Up Bench" listings, which matches the format of the Spectrum brochure pages rather than these products.

**Corrected.** Listings on the wrong page were moved to the right range (Cast Iron Bench was on the FRP boats page, FRP Swing on the dustbin page, Party Swing With Slide on the watching tower page). Name typos were fixed ("plyaground", "MERRY GR", "Multiply"). "Amma Gym For Parks" refers to a Tamil Nadu government scheme, so the product is published as "Outdoor gym setups for parks".

**Listings not published.**

| Listing | Reason |
| --- | --- |
| Kids Giraffe Slides | The photos look like another seller's toy slides. |
| Outdoor Jungle Gym | Stock images only. |
| Fun Riders, Push-up bars, Children Playing Equipment | No usable photos. |
| Mini Combo Set, Double Decker Slide, Yellow Wide Slide, Roller slide | Only computer renders of unknown origin. |
| FRP boats, watching tower machines, FRP dustbin pages | These pages only hold products from other ranges. The home page also mentions FRP paddle boats and mobile toilet vans, with no product details (see section 10). |

**Where each product came from.** Each product page was built from the listings below (`page#listing` on the old site). The Photos column counts the photos on the new page.

| Range | Subcategory | Product and new address | Photos | Built from (old page#listing) |
| --- | --- | --- | --- | --- |
| Water parks | FRP water slides | Multilane racer slide<br>`/products/water-park-equipment/frp-water-slides/multilane-racer-slide` | 4 | `water-park-slides.html#out-door-water-slide`<br>`water-park-equipment.html#water-park-equipment` |
| Water parks | FRP water slides | Spiral and tube slides<br>`/products/water-park-equipment/frp-water-slides/spiral-tube-slide` | 3 | `water-park-slides.html#frp-water-park-slides`<br>`water-park-slides.html#water-slides-frp` |
| Water parks | FRP water slides | Pendulum slide<br>`/products/water-park-equipment/frp-water-slides/pendulum-slide` | 5 | `water-park-slides.html#swimming-pool-water-slide` |
| Water parks | FRP water slides | Wave and family slides<br>`/products/water-park-equipment/frp-water-slides/wave-family-slide` | 3 | `water-park-equipment.html#water-park-equipment-manufacturing`<br>`water-park-equipment.html#rain-dance-water-park-equipment` |
| Water parks | FRP water slides | Slide towers and combination slides<br>`/products/water-park-equipment/frp-water-slides/slide-tower` | 3 | `water-park.html#frp-water-park-slides`<br>`water-park.html#water-park-equipment` |
| Water parks | Aqua play stations | Aqua multiplay station<br>`/products/water-park-equipment/aqua-play-stations/aqua-multiplay-station` | 6 | `water-park-slides.html#aqua-multi-play-station`<br>`water-park.html#water-multiplay-stations` |
| Water parks | Aqua play stations | Kids water play setup<br>`/products/water-park-equipment/aqua-play-stations/kids-water-play-setup` | 4 | `water-multiple-station.html#water-park-equipment-setup-for-kids` |
| Water parks | Aqua play stations | Mini water park<br>`/products/water-park-equipment/aqua-play-stations/mini-water-park` | 2 | `mini-water-park.html#water-park-equipment`<br>`amusement-park.html#mini-water-park-equipment-setup` |
| Water parks | Water park projects | Water park design and turnkey projects<br>`/products/water-park-equipment/water-park-projects/turnkey-water-park` | 6 | `water-park-equipment.html#water-park-equipment`<br>`water-park.html#frp-water-park-slides` |
| Water parks | Rain dance and water features | Rain dance setup<br>`/products/water-park-equipment/rain-dance-and-water-features/rain-dance-setup` | 7 | `rain-dance-setup-and-installation-service.html#rain-dance-setup`<br>`rain-dance.html#rain-dance-setup` |
| Water parks | Rain dance and water features | Mushroom waterfall umbrella<br>`/products/water-park-equipment/rain-dance-and-water-features/mushroom-waterfall-umbrella` | 1 | `swimming-pool.html#swimming-pool-mushroom-umbrella` |
| Playgrounds | Multiplay systems | FRP multiplay stations<br>`/products/playground-equipment/multiplay-systems/frp-multiplay-station` | 6 | `children-park-equipment.html#outdoor-playground-multiplay-station`<br>`multiplay-playground-equipment.html#multi-play-station` |
| Playgrounds | Multiplay systems | Children's park multiplay station<br>`/products/playground-equipment/multiplay-systems/children-park-multiplay-station` | 4 | `multiplay-playground-equipment.html#children-park-multi-play-station` |
| Playgrounds | Multiplay systems | Four-way canopy play station<br>`/products/playground-equipment/multiplay-systems/four-way-canopy-play-station` | 1 | `original-pics-at-site.html#4-way-canopy-play-station` |
| Playgrounds | Multiplay systems | All-in-one combo set<br>`/products/playground-equipment/multiplay-systems/all-in-one-combo-set` | 3 | `multiplay-playground-equipment.html#all-in-one-combo-set` |
| Playgrounds | Multiplay systems | LLDPE multiplay stations<br>`/products/playground-equipment/multiplay-systems/lldpe-multiplay-station` | 5 | `lldpe-multiplay-station.html#lldpe-multiplay-station`<br>`lldpe-multiplay-station.html#multi-play-station`<br>`multiplay-playground-equipment.html#multi-play-station` |
| Playgrounds | Multiplay systems | Party swing with slide<br>`/products/playground-equipment/multiplay-systems/swing-with-slide` | 2 | `multiplay-playground-equipment.html#swing-with-slide`<br>`watching-tower-machines.html#party-swing-with-slide` |
| Playgrounds | Multiplay systems | Play way system (3 lanes)<br>`/products/playground-equipment/multiplay-systems/play-way-system` | 1 | `multiplay-playground-equipment.html#play-way-system` |
| Playgrounds | Slides | FRP straight slides (4 to 10 ft)<br>`/products/playground-equipment/slides/frp-straight-slide` | 5 | `playground-slide.html#8-ft-frp-slide`<br>`playground-slide.html#10-ft-frp-standard-slide`<br>`frp-playground-slide.html#6-ft-frp-simple-slide`<br>`playground-slide.html#4-ft-tini-mini-slide` |
| Playgrounds | Slides | Slide with canopy<br>`/products/playground-equipment/slides/slide-with-canopy` | 2 | `playground-slide.html#slide-with-canopy`<br>`playground-slide.html#frp-slide-with-canopy` |
| Playgrounds | Slides | FRP spiral slide<br>`/products/playground-equipment/slides/frp-spiral-slide` | 2 | `playground-slide.html#frp-spiral-slide`<br>`playground-slide.html#spiral-roto-slide` |
| Playgrounds | Slides | Wave slide<br>`/products/playground-equipment/slides/wave-slide` | 2 | `play-ground-equipment.html#wave-lldp-roto-slide`<br>`playground-slide.html#lldp-roto-slide` |
| Playgrounds | Slides | Jumbo nursery slide<br>`/products/playground-equipment/slides/jumbo-nursery-slide` | 1 | `play-ground-equipment.html#jumbo-nursery-slide` |
| Playgrounds | Swings | Two-seater swing<br>`/products/playground-equipment/swings/double-swing` | 3 | `multiplay-playground-equipment.html#2-seater-swing`<br>`original-pics-at-site.html#playground-double-swing`<br>`playground-swing.html#double-seater-swing` |
| Playgrounds | Swings | Arch swings (2 and 4 seater)<br>`/products/playground-equipment/swings/arch-swing` | 4 | `playground-swing.html#arch-swing-4-seater`<br>`playground-swing.html#arch-swing-2-seater`<br>`playground-swing.html#double-arch-swing` |
| Playgrounds | Swings | Four-seater circular swing<br>`/products/playground-equipment/swings/circular-swing` | 4 | `playground-swing.html#four-seater-circular-swing`<br>`playground-swing.html#circular-swing-4-seater` |
| Playgrounds | Swings | Party swing (4 seater)<br>`/products/playground-equipment/swings/party-swing` | 2 | `playground-swing.html#party-swing-4-seater` |
| Playgrounds | Swings | Bench swing with canopy<br>`/products/playground-equipment/swings/canopy-bench-swing` | 3 | `playground-swing.html#swing-with-canopy` |
| Playgrounds | See-saws and rockers | Two-seater see-saw<br>`/products/playground-equipment/see-saws-and-rockers/two-seater-see-saw` | 2 | `see-saw.html#two-seater-see-saw` |
| Playgrounds | See-saws and rockers | Multi-seater see-saw<br>`/products/playground-equipment/see-saws-and-rockers/multi-seater-see-saw` | 2 | `new-items.html#multi-seater-see-saw` |
| Playgrounds | See-saws and rockers | Double see-saw (4 seater)<br>`/products/playground-equipment/see-saws-and-rockers/double-see-saw` | 3 | `see-saw.html#double-see-saw` |
| Playgrounds | See-saws and rockers | Rocking boats (2 and 4 seater)<br>`/products/playground-equipment/see-saws-and-rockers/rocking-boat` | 2 | `play-ground-equipment.html#4-seater-rocking-boat`<br>`play-ground-equipment.html#2-seater-rocking-boat` |
| Playgrounds | Merry-go-rounds | Rotary chair merry-go-round<br>`/products/playground-equipment/merry-go-rounds/rotary-chair-merry-go-round` | 3 | `merry-go-round.html#rotary-chair-merry-go-round`<br>`play-ground-equipment.html#rotary-chair-mgr` |
| Playgrounds | Merry-go-rounds | Star merry-go-round (6 seater)<br>`/products/playground-equipment/merry-go-rounds/star-merry-go-round` | 2 | `merry-go-round.html#star-shape-merry-go-round`<br>`merry-go-round.html#star-shape-mgr` |
| Playgrounds | Merry-go-rounds | Duck merry-go-round<br>`/products/playground-equipment/merry-go-rounds/duck-merry-go-round` | 5 | `merry-go-round.html#duck-merry-go-round`<br>`merry-go-round.html#duck-shape-mgr` |
| Playgrounds | Merry-go-rounds | Standing merry-go-round<br>`/products/playground-equipment/merry-go-rounds/standing-merry-go-round` | 5 | `merry-go-round.html#merry-go-round`<br>`play-ground-equipment.html#standing-merry-gr` |
| Playgrounds | Merry-go-rounds | Four-seater merry-go-round<br>`/products/playground-equipment/merry-go-rounds/four-seater-merry-go-round` | 4 | `merry-go-round.html#four-seater-merry-go-round`<br>`merry-go-round.html#merry-go-round` |
| Playgrounds | Merry-go-rounds | Horse merry-go-round<br>`/products/playground-equipment/merry-go-rounds/horse-merry-go-round` | 1 | `play-ground-equipment.html#horse-merry-go-round` |
| Playgrounds | Climbers | Rainbow climber<br>`/products/playground-equipment/climbers/rainbow-climber` | 2 | `playground-climber.html#rainbow-playground-climber` |
| Playgrounds | Climbers | Roman ring climber<br>`/products/playground-equipment/climbers/roman-ring-climber` | 3 | `playground-climber.html#roman-ring-climber` |
| Playgrounds | Climbers | A-B and A-B-C letter climbers<br>`/products/playground-equipment/climbers/abc-climber` | 3 | `play-ground-equipment.html#a-b-playground-climber`<br>`playground-climber.html#ab-playground-climber` |
| Playgrounds | Climbers | Globe (moon) climber<br>`/products/playground-equipment/climbers/globe-climber` | 3 | `playground-climber.html#playground-moon-climber` |
| Playgrounds | Climbers | Spider climber<br>`/products/playground-equipment/climbers/spider-climber` | 1 | `playground-climber.html#spider-climber` |
| Playgrounds | Climbers | Dome climber<br>`/products/playground-equipment/climbers/dome-climber` | 2 | `net-climber.html#dome-playground-climber` |
| Playgrounds | Climbers | Net climber<br>`/products/playground-equipment/climbers/net-climber` | 2 | `net-climber.html#playground-net-climber` |
| Outdoor gyms | Walkers and cross trainers | Air walker (single)<br>`/products/outdoor-gym-equipment/walkers-and-trainers/air-walker` | 4 | `green-outdoor-gym.html#outdoor-air-walker`<br>`green-outdoor-gym.html#green-gym-air-walker`<br>`outdoor-fitness-and-gym-equipment.html#air-walker-outdoor-fitness-equipment` |
| Outdoor gyms | Walkers and cross trainers | Double air walker<br>`/products/outdoor-gym-equipment/walkers-and-trainers/double-air-walker` | 4 | `new-items.html#air-walker-double`<br>`green-outdoor-gym.html#outdoor-double-sky-walker`<br>`open-gym-equipment.html#outdoor-green-gym`<br>`open-gym-equipment.html#green-gym-outdoor-gym-equipment` |
| Outdoor gyms | Walkers and cross trainers | Cross trainer<br>`/products/outdoor-gym-equipment/walkers-and-trainers/cross-trainer` | 2 | `open-green-gym-equipment.html#outdoor-green-gym-cross-trainer` |
| Outdoor gyms | Strength and mobility stations | Triple twister<br>`/products/outdoor-gym-equipment/strength-and-mobility/triple-twister` | 4 | `green-outdoor-gym.html#outdoor-gym-triple-twister` |
| Outdoor gyms | Strength and mobility stations | Double surf board<br>`/products/outdoor-gym-equipment/strength-and-mobility/surf-board` | 3 | `open-green-gym-equipment.html#open-green-gym-surf-board` |
| Outdoor gyms | Strength and mobility stations | Outdoor rower<br>`/products/outdoor-gym-equipment/strength-and-mobility/rower` | 2 | `play-ground-equipment.html#outdoor-gym-rower-machine` |
| Outdoor gyms | Strength and mobility stations | Outdoor rider<br>`/products/outdoor-gym-equipment/strength-and-mobility/rider` | 3 | `open-gym-equipment.html#open-green-gym-equipment` |
| Outdoor gyms | Strength and mobility stations | Multi-station outdoor gym<br>`/products/outdoor-gym-equipment/strength-and-mobility/outdoor-gym-multi-station` | 5 | `outdoor-physical-fitness-exercise-range.html#outdoor-gym-equipment`<br>`outdoor-physical-fitness-exercise-range.html#outdoor-gym-equipments` |
| Outdoor gyms | Complete park gyms | Outdoor gym setups for parks<br>`/products/outdoor-gym-equipment/park-gym-setups/park-gym-setup` | 7 | `green-outdoor-gym.html#amma-gym-for-parks`<br>`open-green-gym-equipment.html#arogya-outdoor-fitness-equipment`<br>`outdoor-green-gym-equipment.html#outdoor-green-gym-equipment`<br>`outdoor-fitness-and-gym-equipment.html#push-up-bars-outdoor-fitness-equipment` |
| Park furniture | Benches | Cast iron park bench (3 seater)<br>`/products/park-furniture/benches/cast-iron-bench` | 7 | `cast-iron-bench.html#garden-cast-iron-benches`<br>`fibre-reinforced-plastic-boat.html#cast-iron-bench`<br>`playground-bench.html#cast-iron-park-benches` |
| Park furniture | Benches | FRP strip bench with cast iron frame<br>`/products/park-furniture/benches/frp-strip-cast-iron-bench` | 4 | `garden-benches.html#frp-strip-c-i-bench` |
| Park furniture | Benches | FRP garden bench<br>`/products/park-furniture/benches/frp-garden-bench` | 1 | `park-garden-bench.html#frp-garden-bench` |

## 6. Images

**Used.** 212 photos in 59 sets (57 products and 2 Projects page sets), plus an office photo, a workshop photo and 12 video thumbnails. All come from the company's own listings, its "Original pics at site" page and its YouTube channels. Each was converted to WebP (longest side 1600 px) with black borders trimmed, then lightly sharpened and saved at quality 90, and is served at smaller sizes by the site.

The water park layouts on the Projects and Manufacturing pages are design renders; several carry the L. K. Equipment logo. They are labelled as designs, not photographs of finished sites.

**Not used.** Of the 319 distinct photos, 58 were rejected outright, and low-resolution copies and near-duplicates were skipped:

| Reason | Photos |
| --- | --- |
| Computer renders of unknown origin | 28 |
| Another company's watermark or logo (royalplay.in, Replay, K.K. Enterprise, a "...systems.co.in" mark, one unidentified logo) | 8 |
| Stock-looking photos, including photos of children | 8 |
| Spectrum brochure pages mixed in with the product photos | 7 |
| Screenshots, catalogue captions and promotional video stills | 7 |

Photos in which children can be recognised were also left out.

**To confirm.** These photos are plain white-background product shots that could be catalogue images. Confirm they show the company's own products, or send replacements:

| File in `public/images/products/` | Product |
| --- | --- |
| `mushroom-waterfall-umbrella-1.webp` | Mushroom waterfall umbrella |
| `swing-with-slide-1.webp` | Party swing with slide |
| `frp-straight-slide-5.webp` | FRP straight slides |
| `double-see-saw-3.webp` | Double see-saw |
| `rocking-boat-1.webp`, `rocking-boat-2.webp` | Rocking boats |
| `star-merry-go-round-1.webp` | Star merry-go-round |
| `frp-garden-bench-1.webp` | FRP garden bench |

## 7. Videos

| Video id | Title on the new site | Original YouTube title | Uploaded | Channel | Section |
| --- | --- | --- | --- | --- | --- |
| `8qJIGoeW3f8` | L. K. Equipment company video | corporate vdo ,LK EQUIPMENT | 2021-10-18 | L.K Equipment Nagpur | company |
| `y8PcPgCLeVQ` | Outdoor green gym equipment | Outdoor Green Gym Equipment \| Available on IndiaMART | 2025-11-07 | Lk Equipment | product |
| `V0dC3pTvA0M` | Playground equipment by L. K. Equipment | Playground Equipment By L. K. Equipment, Nagpur | 2014-08-07 | Business Video | product |
| `kDfNMZiXi7A` | Aqua play station design walkthrough | WP video no 19 | 2022-03-19 | L.K Equipment Nagpur | design |
| `ZN9Hrn7kkk0` | Pool and multilane slide design walkthrough | WP video no 18 | 2021-04-05 | L.K Equipment Nagpur | design |
| `3N2EXWjsWtQ` | Resort water park entrance design walkthrough | WP video no 17 | 2021-04-03 | L.K Equipment Nagpur | design |
| `ilaaXOgXlRU` | Water park entrance design walkthrough | WP video no 15 | 2021-01-20 | L.K Equipment Nagpur | design |
| `cQRHaR1F_zM` | Splash pool and play structure design walkthrough | WP video no 14 | 2021-01-20 | L.K Equipment Nagpur | design |
| `CGSHk5dIGCo` | Water park gate design walkthrough | WP video no 13 | 2021-01-20 | L.K Equipment Nagpur | design |
| `MNvuow4tWYs` | Water park master layout walkthrough | WP video no 12 | 2020-12-24 | L.K Equipment Nagpur | design |
| `m6HbOHXwTKk` | Aqua play station with spiral slide walkthrough | WP video no 11 | 2020-12-08 | L.K Equipment Nagpur | design |
| `VRokw9_HKjw` | Site entrance design walkthrough | WP video no 10 | 2020-12-02 | L.K Equipment Nagpur | design |

The titles on the new site describe what each video shows; the original YouTube titles are kept in `src/data/videos.ts`. Two videos are left out: `w96cPXwZE3I`, because its owner has disabled embedding, and `rH-NpxkQAEY` (2013), which shows product lines that are no longer offered. Only a low-resolution thumbnail exists for the company video.

Videos play from youtube-nocookie.com, and only after the visitor presses play.

## 8. Clients

These organisations are named as customers in the company profile and its "Our reputed customer" image. The Clients page lists them with a note that the list does not imply an endorsement. The 19 customers from the "Our reputed customer" image are also shown as logo cards in a "Trusted by leading organisations" section; fifteen have a logo file, and the rest show the name only (see [client-logos.md](client-logos.md)). Tick each name the owner confirms, and remove any the company would rather not name:

**Government departments and local bodies** (Parks, campuses and public spaces)

- [ ] Municipal Corporation
- [ ] Forest Department (FDCM)
- [ ] Agriculture Department
- [ ] MSSIDC
- [ ] Cantonment Board
- [ ] Zilla Parishad schools
- [ ] Government schools
- [ ] Sarva Shiksha Abhiyan

**Defence and police** (Campuses and residential areas)

- [ ] Indian Air Force
- [ ] Air Force Station
- [ ] Brigade of the Guards
- [ ] Indian Ordnance Factories
- [ ] SVP National Police Academy, Hyderabad

**Public sector and industry** (Townships and company campuses)

- [ ] NTPC
- [ ] HAL
- [ ] Bata
- [ ] TATA
- [ ] Tata Chemicals Ltd
- [ ] RattanIndia
- [ ] Larsen & Toubro
- [ ] JSW Steel Ltd
- [ ] JK Lakshmi Cement Ltd
- [ ] Aditya Birla Group
- [ ] S.T.C. Jabalpur, MP
- [ ] Bank of India

**Schools and universities** (Play areas and school grounds)

- [ ] Nagpur University
- [ ] Army Public School, Bhopal
- [ ] Hillfort Public School
- [ ] Academic Heights Public School, Bina
- [ ] Sri Bharathi Vidhyasharam Matriculation School, Arni
- [ ] Private and international schools

**Leisure, hospitality and real estate** (Water parks, resorts and housing)

- [ ] Fun Planet Water Park, Nagpur
- [ ] Hotels and resorts
- [ ] Builders and developers
- [ ] Charity missions

## 9. Certificates and claims

| Item | Status on the old site | New site |
| --- | --- | --- |
| ISO 9001:2008, issued by KVQA, certificate I/QSC-5619 | Valid 24 April 2012 to 23 April 2015. The site still calls the company "ISO 9001:2008 certified". | Not shown: expired, and the 2008 edition of ISO 9001 has been withdrawn. |
| MSSIDC registration | Valid 9 May 2011 to 8 May 2014 | Not shown: expired. |
| ISO 9001:2015, ISI, CE, BIS, EN, ASTM | Named in some listings, with no certificate | Not shown. |
| IndiaMART TrustSEAL | Behind an IndiaMART login | Not checked, not shown. |

The Quality page describes the company's checks and finishes, and shows a Certificates section only when `src/data/certifications.ts` has a certificate that is valid on the day the site is built. To add one, send a copy of the current certificate.

The pendulum slide listing says its structure uses "ISI pipes"; that wording is kept as a material description. Confirm it.

## 10. Owner confirmation list

- [ ] The official phone number for the site (section 4).
- [ ] A WhatsApp number, if WhatsApp enquiries are wanted. WhatsApp stays hidden until then.
- [ ] A business email for enquiries and for display.
- [ ] Year established: 2008 or 2009.
- [ ] Office landmark ("Opp. NBSS" or "near NRCC office") and the map pin.
- [ ] Whether the factory address may be published.
- [ ] Which products are made in-house. The profile also says products are "procured from trusted vendors".
- [ ] The client names in section 8, and that naming them is acceptable.
- [ ] Approval to show the fifteen client logos, including written permission from the Brigade of the Guards Regimental Centre and Army Public School, Bhopal for their crests, listed in [client-logos.md](client-logos.md), and official files for the others where wanted. The Bata file is not from an official source.
- [ ] The video titles in section 7.
- [ ] The white-background product photos in section 6.
- [ ] The design renders on the Projects page were made by the company's design team.
- [ ] The specifications marked "listed" on product pages are still current.
- [ ] Whether L. K. Equipment owns the brochures watermarked www.spectrumwaterrides.com. If it does, they can be reconsidered. The printed catalogue and the Managing Director's business card both name Spectrum Water Rides Pvt. Ltd. as a unit of LK Equipment; the company name question is in [catalogue-audit.md](catalogue-audit.md), section D1.
- [ ] FRP paddle boats and mobile toilet vans: still offered? If so, send details and photos. The printed catalogue lists four mobile toilet vans, which now have a product page ([catalogue-audit.md](catalogue-audit.md), section B2).
- [ ] The rental rain dance setups "within city": still offered?
- [ ] Whether to name the mentor, Mr. Ashfaque Khan, on the About page.
- [ ] Warranty terms, typical delivery time and business hours, if they should be published.
- [ ] The privacy policy, reviewed by the owner or a legal adviser before launch.
- [ ] Who controls the DNS for lkequipment.in.

## 11. Assets still needed

- The logo as a vector file (SVG, PDF or AI). The site uses the "LK" mark redrawn from the PNG on the current site.
- Current certificates, as PDF or scans.
- Photos of completed installations, with the location and the client's agreement to show them.
- Photos of the factory, the team and fabrication work. The site has one workshop photo and one office photo.
- A sharper thumbnail for the company video, or a new company video.
- Written testimonials, with the customer's permission, if a testimonials section is wanted.
- Client logos, only with each organisation's permission: an official file for Sri Bharathi (Arni), and official files from Bata, HAL and Larsen & Toubro to replace the copies in use. See [client-logos.md](client-logos.md).

## 12. Could not be accessed

- The IndiaMART TrustSEAL certificate page, which needs an IndiaMART login with a one-time password.
- www.spectrumwaterrides.com, whose domain does not resolve, so the brochure watermark could not be traced.
