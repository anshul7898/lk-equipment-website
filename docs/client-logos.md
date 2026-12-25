# Client logos

The "Trusted by leading organisations" section shows the 19 customers from the "Our reputed customer" page of the company profile. It appears on the home page, About, Manufacturing, Projects, Products, the four product range pages and, as a static grid, on Clients and industries. The data is `showcaseClients` in `src/data/clients.ts`, and the files are in `public/images/clients/`.

The logos are trade marks of their owners. They are shown only to identify customers, with a note that they do not imply an endorsement or partnership. No logo has been redrawn, recoloured, stretched or cropped from the brochure photo. **Before the site goes live with these logos, the business owner must confirm each customer and, where the organisation requires it, get its permission to show the logo.** Remove the `logo` field of any entry that is not approved, and the card falls back to the name and a neutral sector icon.

## Logos in use

| Organisation | File | Source | Notes |
|---|---|---|---|
| NTPC | `ntpc.svg` | Wikimedia Commons, "File:National Thermal Power logo.svg", marked public domain there. The vector is taken from an NTPC PDF. | Copyright status only; the mark is still NTPC's trade mark. Replace with a file from NTPC if one is supplied. |
| Tata Chemicals Ltd | `tata-chemicals.svg` | Official website: `tatachemicals.com/assets/common/images/logos/logo-primary.svg` | The current wordmark. The brochure shows an older lock-up with the Tata emblem. |
| JSW Steel Ltd | `jsw-steel.webp` | Official JSW Group website: `jsw.in/wp-content/themes/JSWGroup/images/JSW_Group_Logo.png`. Transparent margins trimmed, saved as lossless WebP (217 x 102). | This is the JSW Group mark. The brochure shows it with "JSW Steel Ltd." beneath; ask whether a JSW Steel lock-up is preferred. |
| JK Lakshmi Cement Ltd | `jk-lakshmi-cement.webp` | Official website: `jklakshmicement.com/wp-content/themes/jk-laxmi/images/jk-logo.png`. Lossless WebP (300 x 60). | The current logo, which differs from the older one in the brochure. |
| Aditya Birla Group | `aditya-birla-group.webp` | Official website: `adityabirla.com/_next/static/media/logo.5fda4139.jpg`. White margins trimmed, WebP quality 90 (490 x 276). | The source is a JPEG on white, so the file has a white background, which matches the white cards. |
| Bata | `bata.svg` | Wikimedia Commons, "File:Bata.svg", marked public domain there; Commons credits brandlogos.net. | **Not from an official source.** Replace with a file from Bata or the business owner. |
| HAL | `hal.webp` | Wikimedia Commons, "File:Hindustan Aeronautics Limited Logo.png" (1920 x 791), which credits `hal-india.co.in`. Transparent margins trimmed, WebP quality 90 (560 x 220). | Matches the logo in the brochure. Commons lists it under CC BY-SA 4.0; the artwork is HAL's. The official site's own file (`hal-india.co.in/assets/images/logo.png`) is only 174 px wide and adds lines of small text, so the larger copy is used. Replace with a file from HAL if one is supplied. |
| Larsen & Toubro | `larsen-toubro.svg` | English Wikipedia, "File:Larsen&Toubro logo.svg", taken from the L&T Annual Report 2016-17. Used unchanged. | The L&T mark in L&T blue (#004f8a), without the wordmark; the name is shown under it. The official website only has a white version for dark backgrounds. Wikipedia hosts it as a non-free logo, so the right to show it rests on the owner's approval, as for every logo here. |
| Hillfort Public School | `hillfort-public-school.webp` | Official website: `hillfortpublicschool.edu.in/wp-content/uploads/2021/06/logo-f-1-1.png`; the site's contact page gives 12, Fuke Patil Marg, Ambazari Hilltop, Ram Nagar, Nagpur. Margins trimmed, lossless WebP (161 x 158). | Matches the brochure logo; the official file adds the line "Empowering minds!", kept as supplied. The file is small, so a larger one from the school would look sharper. |
| Bank of India | `bank-of-india.webp` | Supplied by the site owner (a 3840 x 2160 image of the current logo). White margins trimmed, resized to 720 x 287, WebP quality 90. | The current logo; the brochure shows it with the line "Relationships beyond banking". The original source of the file is not recorded, so confirm it with the bank's brand team if possible. |
| Brigade of the Guards | `brigade-of-the-guards.webp` | Supplied by the site owner (1280 x 1262 crest on a transparent background). Trimmed, resized to 244 x 240, WebP quality 90. | **An Indian Army regimental badge.** It carries no State Emblem, but the Army controls the use of its insignia. Get written permission from the Brigade of the Guards Regimental Centre, Kamptee, before launch, or remove the `logo` field. |
| Army Public School, Bhopal | `army-public-school-bhopal.webp` | Supplied by the site owner (250 x 250, white background). Trimmed to 172 x 232, WebP quality 90. | The common crest of the Army Public Schools, without a place name; the brochure shows the Bhopal school's version, with "Bhopal" in the lower band. Get the school's permission before launch, and replace with its own file if it supplies one. A version showing "Agra Cantt." (a different school) and a decorated version with photos inside the crest were offered and not used. |
| Sarva Shiksha Abhiyan | `sarva-shiksha-abhiyan.webp` | Supplied by the site owner (512 x 298 JPEG). The orange frame around the image, which is not part of the logo, was cropped off and the white margin trimmed; WebP quality 90 (478 x 141). | Matches the brochure. The scheme merged into Samagra Shiksha in 2018, and this is a Government of India scheme logo, so confirm it may be shown. |
| Academic Heights Public School, Bina | `academic-heights-public-school.webp` | Official website of the Academic Heights group: `academicheights.in/assets/AHPS Logo.webp` (778 x 320); the site owner supplied the same logo at lower resolution and asked for it to be used. Trimmed, resized to 420 x 121, WebP quality 90. | The current group logo; the brochure shows an older crest. The group's branch list (December 2026) has no Bina school, so the owner should confirm the Bina school still belongs to the group. |
| Fun Planet Water Park, Nagpur | `fun-planet.webp` | Official website: `funplanet.in/images/logo.png` (Fun Planet, Patansaongi, Nagpur). Margins trimmed, WebP quality 90 (294 x 224). | Matches the logo in the brochure. |

All SVG files were checked: they contain no scripts and no links to outside files. Fifteen of the 19 cards have a logo.

## Shown by name, with a sector icon

No official file could be found, or the file was not suitable:

| Organisation | Why there is no logo |
|---|---|
| Sri Bharathi Vidhyasharam Matriculation School, Arni | No website found. |

Left out on purpose. These emblems include the State Emblem of India, and the State Emblem of India (Prohibition of Improper Use) Act, 2005, bans its use in trade or business, so they are shown by name only. Files for the Indian Air Force and Indian Ordnance Factories were offered and were not used for this reason.

| Organisation | Emblem in the brochure |
|---|---|
| Indian Ordnance Factories | State Emblem over crossed rifles and a cannon |
| Indian Air Force | State Emblem over the Air Force eagle |
| SVP National Police Academy, Hyderabad | State Emblem over the academy crest |

## Identified from the brochure photo

The photo shows 19 logos, all already listed in `clientGroups`. Three needed a closer look: the shield with "Truth is God, Bhopal" is **Army Public School, Bhopal** (not Bhopal Police); the red script logo is **Bata** (not Maruti); and the gold eagle with a banner is **Brigade of the Guards**.

## Adding or replacing a logo

1. Get the file from the organisation, or from its official website or brand page, with the business owner's approval. Prefer SVG; otherwise a PNG at least 400 px wide.
2. For a raster file, trim the empty margin and save it as WebP in `public/images/clients/`, keeping the colours and proportions. Lossless suits flat logos.
3. Set `logo: { src, width, height }` on the entry in `showcaseClients`, using the file's pixel size (or the SVG's viewBox).
4. Run `npm test`. It checks that every showcase client is in `clientGroups`, that names are not repeated, and that every logo file exists.
5. Update the table above.
