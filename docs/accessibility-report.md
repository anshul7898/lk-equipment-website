# Responsiveness, compatibility and accessibility report

Target: WCAG 2.2 level AA, a layout that works from 280 px foldable screens to 4K
and ultrawide displays, and a usable page in older browsers and smart TVs.

This report says exactly what was tested and how. Everything below was run in
**headless Google Chrome 159 on macOS 27**, driven through the Chrome DevTools
Protocol, with **axe-core 4.14.1** for automated rule checks. Devices, older
browsers and user settings were **emulated** in that browser. No physical phone,
tablet, TV, other browser engine or screen reader was used. Section 9 lists what
still needs a real device.

Test dates: 24 to 26 December 2026. The final run of every check in this report
was on commit `6f9770b`, which includes the customer logo row, the printed
catalogue (101 sitemap paths) and the fixes from this audit. A site-wide
typography change started on 26 December, after this run, and is not covered;
see section 9.

## 1. Pages audited

- **Automated rules (axe):** every page in the sitemap plus the 404 page: 101
  paths, each at phone (390 x 844) and desktop (1440 x 900) size, plus open states: the
  mobile menu, the products dropdown, the photo viewer, and the contact form showing
  errors.
- **Layout, text size, keyboard and motion:** 16 templates that cover every page type:
  home, product listing, range, sub-range, two product pages, about, manufacturing,
  quality, projects, videos, clients, contact, request a quote, privacy policy and
  the 404 page.
- **Forms:** the contact and quotation forms, with and without email delivery switched on.

## 2. Improvements made

Layout and responsiveness
- Sizes moved to `rem`, so the layout follows the visitor's text size. On large
  displays (from 2200 x 1200 px) the root size steps up to 112.5%, 125%, 150% and
  175%, so a QHD or 4K screen shows a scaled page rather than a small one in the middle.
- Narrow screens (below 360 px) use 1rem side padding. The manufacturing materials
  table no longer has a minimum width.
- Long words can break when there is no room: `overflow-wrap: break-word` on the
  page, and `anywhere` on headings and the wide display face, so a single word
  such as a phone-number group cannot push the page sideways.
- Grids with no column template below their first breakpoint (for example
  `grid sm:grid-cols-2`) used to get one implicit column, and that column grows to
  fit its longest word. A base rule now gives every such grid one `minmax(0, 1fr)`
  column, so large text wraps inside the screen. Any `grid-cols-*` class still
  takes precedence, so normal layouts do not change.
- The logo wordmark can wrap instead of pushing the menu button off screen.
- The large phone numbers (home, contact, request a quote) may wrap again. At
  normal text size they still fit on one line from 320 px up, at the smaller
  phone sizes set on 25 December. With `nowrap`, at 200% text they ran off the
  screen.
- Headings no longer jump when the web font arrives. The wide display face is
  about a quarter wider than Arial, so with the old fallback a heading took one
  line fewer until Archivo loaded, then grew and pushed the page down (layout
  shift 0.109 on `/projects` on slow 3G). New fallbacks scale Arial to the
  measured width of each weight. The hero box is now in `em` instead of `ch`,
  because `ch` changes with the font. Now 281 of 282 wide headings keep their
  height when the font loads (the one exception is a card that stretches to the
  height of its neighbours in the home product rail).
- All three data tables (specifications, variants, materials) sit in one shared
  scroll box (`TableScroll`). It is a named region, can take keyboard focus, and
  scrolls sideways inside itself when the table is wider than the screen.
- `.h-viewport` and `.min-h-viewport` replace `h-screen` and `h-dvh`, with a
  `100vh` fallback for browsers without `dvh`.
- On short screens (height up to 30rem: phones in landscape, high zoom) the sticky
  header and the bottom action bar stop following the page.
- `scroll-padding` keeps focused elements and `#anchor` targets clear of the sticky
  header and the bottom bar.

Keyboard and focus
- One focus ring for the whole site: white, cyan-ink and white rings. It passes 3:1
  on both light and dark backgrounds, and sits outside the cascade layers so utility
  classes cannot remove it. In forced colours a transparent outline turns into the
  system highlight colour.
- Header dropdowns: Escape closes the open menu and puts focus back on its button,
  and tabbing out of a menu closes it.
- The embedded Google map is out of the Tab order. Inside the cross-origin frame
  this page cannot show where focus is, and the map adds about a dozen stops. The
  "Open in Google Maps" link just before it gives keyboard users the same map.

Contrast and visibility
- Form field borders darkened to #768da0 (3.4:1). Translucent borders replaced with
  solid colours. The photo viewer and the "Enlarge" label have solid backgrounds.
- Selected items have an outline in forced colours, and the current page is underlined.
- Scroll reveals no longer leave text faded. The scroll-driven fades were measured
  against each block's full height, so text that was fully on screen stayed faded
  (down to opacity 0) while the visitor rested there. They were replaced with a fade
  that starts when a block comes into view and always runs to the end
  (`scroll-reveal.tsx`, by the design session). Nothing is hidden without
  JavaScript or with reduced motion.

Screen readers and structure
- The bottom action bar is a named `nav` landmark ("Quick contact"), and the
  WhatsApp button sits in a named `aside`.
- The photo gallery announces how many photos a filter shows.
- YouTube embeds request captions by default (`cc_load_policy=1`).

Touch
- The photo viewer can be swiped left and right. The Previous and Next buttons do
  the same for everyone else.

Motion
- Under `prefers-reduced-motion` every animation and transition is reduced to an
  instant change, and smooth scrolling is off.
- The moving row of customer logos (built by the performance session, checked
  here) has a visible "Pause moving logos" button (WCAG 2.2.2), works by keyboard,
  and becomes a still row with no button under reduced motion. The duplicate copy
  needed for the loop is hidden from screen readers and cannot take focus.

Older browsers and smart TVs
- Browsers without CSS cascade layers cannot read the main stylesheet. A small
  inline script detects this and loads `public/legacy.css`: a plain single-column
  page where every link, phone number and form still works. It hides the menu
  photos and switches off all motion. Modern browsers never download it.

## 3. Devices and viewports tested (emulated)

| Group | Sizes (CSS px) |
| --- | --- |
| Foldable and small phones | 280 x 653, 320 x 568, 375 x 667, 430 x 932 |
| Phones in landscape | 568 x 320, 667 x 375, 932 x 430 |
| Tablets | 768 x 1024, 820 x 1180, 1024 x 768, 1366 x 1024 |
| Laptops and desktops | 1280 x 720, 1440 x 900, 1920 x 1080 |
| Large displays | 2560 x 1440, 3440 x 1440 (ultrawide), 3840 x 2160 (4K) |

Phone and tablet sizes ran with mobile and touch emulation on. At each size,
every template was checked for:
- sideways scrolling;
- text cut off inside its box;
- text off the screen;
- how much of a short screen the fixed header and bar cover.

Screenshots were reviewed at 280, 667 landscape, 820, 1920, 3440 and 3840.

The customer logo row scrolls sideways inside its own clipped box, so the names
of cards that have not yet scrolled into view sit past the screen edge. The
checks flag these as "text off screen". They were reviewed one by one and
excluded: the page itself never scrolls sideways, the row can be paused, and the
full list is on `/clients`. Every other result below is counted as measured.

Also tested:
- **Browser zoom:** zooming to 200% halves the CSS viewport, so 1280 px at 200%
  is the 640 px case. The 568 to 768 px sizes cover it.
- **Text-only zoom at 200%:** Chrome's own default font size doubled (16 to 32 px),
  which also moves `rem` media queries as a real browser setting does. Run at 320,
  390, 768 and 1280.
- **WCAG 1.4.12 text spacing:** line height 1.5, letter spacing 0.12em, word
  spacing 0.16em and paragraph spacing 2em. Run at 320, 390, 768 and 1280.
- **Orientation:** portrait and landscape phone and tablet sizes, as listed above.

## 4. Operating systems and browsers tested

| Tested | How |
| --- | --- |
| Google Chrome 159, macOS 27 | Headless, all checks in this report |
| "Older browser" mode | Chrome 159 with every `@layer` block stripped from the CSS and `CSSLayerBlockRule` removed. This copies what a browser without cascade layers receives; it is not a real old browser |
| JavaScript switched off | Chrome 159 with script execution disabled |
| Forced colours (Windows contrast themes) | Chrome 159 with `forced-colors: active` emulated |
| Reduced motion | Chrome 159 with `prefers-reduced-motion: reduce` emulated |

Not tested in this audit:
- Safari or WebKit (macOS, iOS or iPadOS);
- Firefox;
- Edge;
- Samsung Internet;
- any Android or Windows device;
- any smart TV browser.

The design session reports running its own interaction and layout checks in
WebKit through Playwright. Those runs are not repeated or confirmed here.

## 5. Accessibility issues found and fixed

| Issue | WCAG | Fix |
| --- | --- | --- |
| Focus ring (cyan, about 2.4:1) too faint on white | 2.4.7, 1.4.11 | Three-ring focus indicator, at least 3:1 on any background |
| Form field borders about 2.1:1 | 1.4.11 | Border #768da0, 3.4:1 |
| Bottom action bar outside any landmark | 1.3.1 (axe "region") | Named `nav` |
| Variants table scrolled but could not take keyboard focus | 2.1.1 | Focusable named scroll region, now shared by all tables |
| Photo viewer text over a transparent dialog | 1.4.3 | Solid dark dialog background |
| Page scrolled sideways at 280 px (header, materials table, "Manufacturing" heading) | 1.4.10 | Narrow padding, no table minimum width, words may break |
| Menu button pushed off screen under text spacing | 1.4.12 | Logo wordmark may wrap |
| Page scrolled sideways at 200% text on phones (display-face words, phone numbers, GSTIN, tables) | 1.4.4, 1.4.10 | `overflow-wrap: anywhere` where needed; tables scroll in their own box |
| Phone layout grids grew to their longest word, so large text pushed pages sideways | 1.4.4, 1.4.10 | One `minmax(0, 1fr)` default column for every grid without a template |
| Focus entered the Google map with no visible indicator | 2.4.7 | Map out of Tab order; same map through the link before it |
| Dropdown stayed open after tabbing away; Escape did not return focus | 2.4.3, 2.1.2 | Close on focus leaving; Escape refocuses the button |
| Sticky header and bar covered a third of landscape phone screens | 2.4.11 | Both turn static on short screens; `scroll-padding` added |
| Text faded at rest after scroll reveals (down to opacity 0) | 1.4.3 | Reveal replaced with a time-based fade started on entry |
| Old-browser fallback showed large menu photos above every page | Usability | Hidden in `legacy.css`, motion off |
| Gallery filter changes not announced | 4.1.3 | Polite live status with the photo count |
| Large phone numbers could not wrap, so at 200% text they ran off phone screens | 1.4.4 | `nowrap` removed; still one line at normal size from 320 px |
| Headings grew when the web font arrived, moving the page (0.109 layout shift on `/projects`) | Not WCAG (Core Web Vitals) | Width-matched fallback fonts for the wide face; hero box in `em` |

## 6. WCAG 2.2 AA checks

Automated (axe-core 4.14.1, tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa and
best-practice) on the final build: **0 violations** on 101 paths at 390 and 1440 px plus the open states, measured on the resting page (1.5 s after scrolling, so fades have finished). axe left 207 page states "needing review" for contrast, because the text sits on a photo or gradient it cannot measure; those were measured from pixels (see the second row of the next table).

Automated checks written for this audit:

| Criterion | Check | Result |
| --- | --- | --- |
| 1.4.3 Contrast (minimum) | Every text and background pair on key pages, computed from rendered colours | All pass: 28 distinct pairs, lowest 5.48:1 |
| 1.4.3, text over photos and gradients | Every element axe could not decide: the text and its underline are hidden, the area behind each line of text is captured, and the text colour is compared with every pixel. The result is the 2nd-worst percentile, so a few stray pixels do not decide it | Pass: 978 elements on 14 templates at 390 and 1440 px, 0 below the required ratio; lowest 5.26:1 |
| 1.4.3, at rest after scrolling | Opacity of every text element fully on screen, at each scroll position after scrolling stops | Pass: 0 faded items at 585 resting positions on 10 templates at 390 and 1440 px (measured 1.1 s after each scroll stops, opacity counted through all parents) |
| 1.4.4 Resize text | Browser font size at 200% | Pass at 768 and 1280 px (0 failures on 16 templates). Also tried on phones, beyond the AA requirement: every template fits a 390 px phone at 200% text; at 320 px see section 9 |
| 1.4.10 Reflow | No sideways scroll at 320 px and up; at 280 px too | Pass: 0 failures at all 17 sizes from 280 px to 3840 px on 16 templates (customer-row captions excluded, see section 3) |
| 1.4.11 Non-text contrast | Focus ring, field borders, selected states | Pass |
| 1.4.12 Text spacing | WCAG spacing overrides at 320 to 1280 px | Pass: 0 failures at 320, 390, 768 and 1280 px on 16 templates |
| 1.4.13 Content on hover or focus | Dropdowns open on click or Enter (not on hover), close with Escape or when focus leaves | Pass. One open point: see section 9 (gallery hover captions) |
| 2.1.1 Keyboard, 2.1.2 No keyboard trap | Tab through every stop on 16 templates, in 3 profiles | Pass: 4,434 focus stops on 16 templates in 3 profiles (390 phone, 1440 desktop, 1920 TV-size), 0 failures |
| 2.4.7 Focus visible, 2.4.11 Focus not obscured | Every stop shows the ring, and none is under the sticky header or bottom bar | Pass: 4,434 focus stops on 16 templates in 3 profiles (390 phone, 1440 desktop, 1920 TV-size), 0 failures |
| 2.5.8 Target size (minimum) | Every link, button and field on 14 templates at 390 and 1440 px: at least 24 x 24 px, or spaced so a 24 px circle touches no other target (links in sentences exempt). The check was confirmed to catch planted 10 px buttons | Pass (28 of 28) |
| 2.2.2 Pause, stop, hide | The moving customer row: the pause button is visible, named and 44 px tall; Enter pauses and Space resumes; the duplicate copy is hidden and has no focus stops; reduced motion shows a still row | Pass (13 of 13, at 390 and 1440 px) |
| 2.3.3 Animation from interactions | Reduced motion: no running animations or transitions | Pass: no animations or transitions run, smooth scrolling off |
| 3.3.1, 3.3.3 Error identification and suggestion | Forms: a summary appears, required fields are flagged, errors are linked to their fields, focus moves to the first invalid field, a wrong mobile number is explained, typed values are kept | Pass (24 of 24 form checks) |
| 4.1.3 Status messages | Form result and gallery count announced through live regions | Pass |
| Forced colours | Buttons, focus, selection and fields remain visible | Pass (6 of 6) |

Interaction checks: 40 of 40 pass:
- mobile menu;
- dropdowns by mouse and keyboard;
- skip link;
- product gallery and photo viewer by keyboard and swipe;
- projects filter;
- video player loading;
- product search;
- the contact map frame loads as it nears the screen, stays out of the Tab order and is not blocked by the content security policy;
- no console errors.

Not automatable, and not covered by the above:
- meaningful alt text and headings (reviewed by hand during the build, not by a tool);
- reading order as heard;
- whether error messages make sense when read aloud.

## 7. Keyboard and screen-reader results

**Keyboard (tested).** On every template, at phone, desktop and 1920 x 1080 TV-size
layouts, Tab reaches every link, button and field in a logical order. Each stop
shows the focus ring and none is hidden under a fixed bar. The skip link is the
first stop. Dropdowns, the mobile menu and the photo viewer open with Enter, close
with Escape and return focus. The photo viewer also moves with the arrow keys.
TV remotes usually send arrow keys rather than Tab, and that was not tested
(see section 9).

**Screen readers (not tested).** No screen reader was run: not NVDA, JAWS, VoiceOver
or TalkBack. What was verified instead:
- landmarks, headings, accessible names and live regions, with axe and by inspecting the markup;
- the gallery status message;
- form errors (`aria-invalid`, `aria-describedby`, error summary);
- icon-only controls have names.

How these sound in a real screen reader is unconfirmed.

## 8. Performance

Measured as a mid-range phone (390 x 844 at 2x, 4x CPU slowdown) on Chrome's "Fast
3G" profile (562 ms latency, 1.6 Mbps down) with the cache off:

| Page | Largest paint | Layout shift | HTML | JS | CSS | Images | Font | Requests |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 1.76 to 3.41 s | 0 | 41 KB | 165 KB | 15 KB | 214 KB | 58 KB | 23 |
| Products | 1.65 to 2.98 s | 0 | 57 KB | 166 KB | 15 KB | 272 KB | 58 KB | 26 |
| Product page (multilane racer slide) | 1.72 to 2.29 s | 0 | 25 KB | 175 KB | 15 KB | 80 KB | 58 KB | 31 |
| Projects | 2.28 to 2.55 s | 0 | 34 KB | 154 KB | 15 KB | 1,463 KB | 58 KB | 52 |
| Contact | 1.56 to 2.05 s | 0 | 21 KB | 166 KB | 15 KB | 0 KB | 58 KB | 17 |

Sizes are bytes transferred (compressed), measured on a local `next start` server,
so there is no real network distance on top of the emulated latency. Sizes are
from `6f9770b`. Largest-paint times are the range over three runs on 25 and 26
December. They vary with the load on the test machine (an 8 GB Mac that was
swapping, with other work running; the slowest run was at a load average of 7.4),
because the 4x CPU slowdown is applied on top of whatever CPU is free. The lowest
figures, from the quietest run, are all under the 2.5 s "good" mark; the busiest
run put home and products near 3 s. No page shifts its layout while loading. On
`/projects` it was 0.109 before the font fix in section 2, and 0.058 in one
intermediate run. Photos below the first screen load lazily (for example 120 of
129 on `/projects`). The site also has a Lighthouse study with
before-and-after figures in `docs/performance-report.md`.

## 9. Remaining limitations

- **Older browsers and smart TVs.**
  - Full design and interactivity need Chrome or Edge 111+, Firefox 111+ or
    Safari 16.4+ (iOS 16.4+). That is the documented floor of Next.js 16 and
    Tailwind CSS 4.
  - Browsers without cascade layers get the plain fallback page. Those are about
    Chrome 99, Safari 15.4 and Firefox 97 and older, which includes many TVs
    made before 2023.
  - Between the fallback and the floor (for example Safari 15.4 to 16.3), the main
    stylesheet loads, but some newer features may not work. Examples are
    `color-mix()`, `@property`-based effects and view transitions. The page should
    stay readable, but this was not tested on a real browser.
  - Very old TV browsers that cannot run the site's JavaScript still get working
    links and forms, through ordinary page loads.
- **TV remotes.** Navigation by arrow keys (spatial navigation) was not tested.
  On TVs that do not map arrow keys to focus movement, some controls may be hard
  to reach.
- **Phones at 320 px with 200% text.** With the browser text size at 200% on a 320 px
  screen (the same space as a 160 px screen at normal size), 6 of 16 templates
  scroll sideways by 5 to 70 px: home, about, manufacturing, quality, projects and
  clients. On products, nothing scrolls, but one button runs past the screen
  edge. The contact page's phone number now wraps; at 280 px with 200% text it is
  still 10 px too wide. This is stricter than WCAG AA asks (reflow is required
  at 320 px with normal text, which passes). Before the grid fix above, 11
  templates scrolled. The rest come from a single long word, such as
  "manufacturing", inside a button with padding:
  at 32 px bold it is wider than the 256 px of usable width. The only remaining
  fix would be to break words in the middle inside buttons, which reads worse than
  the overflow, so it was left. At 390 px every template fits at 200% text.
- **Tables on narrow screens** scroll sideways inside their own box rather than
  reflowing. WCAG 1.4.10 allows this for data tables.
- **Gallery hover captions** (projects page). Captions slide over the bottom of a
  photo on hover or keyboard focus, inside the photo's own button. Moving the
  pointer or focus away hides them, but Escape does not. WCAG 1.4.13 asks for a
  way to dismiss hover content without moving the pointer. The caption repeats the
  button's accessible name and hides nothing else, so the impact is small. It is
  left for the design owner to decide.
- **The embedded map** cannot be operated from the keyboard on this page; the link
  to Google Maps before it is the keyboard route.
- **Motion needs JavaScript to start.** Without JavaScript nothing is hidden;
  reveals simply do not play.
- **GitHub Pages build.** Its image loader serves every photo at full size (no
  responsive widths), so that copy of the site is heavier on phones than the
  normal build.
- **Third-party content.** The YouTube player and the Google map are outside this
  site's control. Their own accessibility was not audited.
- **Typography change after this run.** A site-wide typography change (fonts,
  sizes, line heights) was started by another session on 26 December, after the
  final run. Text size, contrast, spacing and overflow results may change with it,
  so the checks need to run again once it is finished.
- **Customer logos.** The logo row shows third-party trade marks taken from public
  sources (see `docs/client-logos.md`). The business owner must confirm each
  customer and, where required, get permission to show the logo before launch.
  That includes written permission for the Brigade of the Guards badge.

## 10. What needs real devices

Browser emulation cannot confirm the following:

1. **Safari on iPhone and iPad:**
   - toolbar and safe-area behaviour, `dvh` units, the swipe gesture in the photo viewer;
   - VoiceOver: rotor headings and landmarks, form errors, the gallery status, the photo viewer.
2. **Chrome on Android:**
   - TalkBack, the system font size at its largest settings, the on-screen keyboard over the forms.
3. **Windows:**
   - NVDA and JAWS with Chrome, Edge and Firefox;
   - a real Windows contrast theme (only emulated here);
   - 200% display scaling.
4. **Firefox and Edge** on desktop.
5. **Smart TVs:**
   - Samsung Tizen, LG webOS, Android TV and a pre-2023 model, to confirm whether
     each gets the full site or the fallback;
   - remote-control navigation;
   - readability at viewing distance.
6. **Foldables:** the Galaxy Z Fold cover and inner screens, including the switch
   between them.
7. **Real network conditions:** a 3G or congested 4G connection in India, for load
   times outside emulation.

## How to rerun the checks

The scripts used for this audit drive headless Chrome over the DevTools Protocol
and were kept outside the repository. To repeat the main checks with standard tools:
- Lighthouse or axe DevTools on each template at 390 and 1440 px.
- Chrome DevTools device toolbar at the sizes in section 3.
- Chrome settings, Appearance, Font size "Very large" for 200% text.
- The "Rendering" panel for forced colours and reduced motion.
