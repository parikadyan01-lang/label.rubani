# HANDOFF — Label Rubani website

_Last updated: 8 Dec 2026 · **Checkpoint 09 — FINAL DELIVERY. Phases 1–9 complete.**_
**Everything lives in this ONE folder (`rubani-website/`). Upload this whole folder to GitHub — nothing else is needed.** (`_reference/` and `_recovered-originals/` are private notes; they can stay or be deleted before publishing.)

## 1. Overview
Frontend-only site (HTML5 / CSS3 / vanilla JS — no build step) for **Label Rubani**, a women's fashion & lifestyle boutique in Panipat, Haryana. Goals: lead generation (WhatsApp / phone / Instagram) and brand awareness. Authoritative requirements: `_reference/ORIGINAL-MASTER-PROMPT.txt`. Earlier design decisions: `DESIGN-SPEC.md`. Continuity rules the user set: complete project folder at every stage, runnable at every checkpoint, ZIP of the ENTIRE folder after every phase, HANDOFF/README/PROGRESS-LOG/CONTINUATION-PROMPT kept current. **Securing files comes before adding features.**

## 2. Current stage
Phases 1–9 ✅ **COMPLETE.** Phase 6 (Contact) ✅ · Phase 7 (3 policy pages) ✅ · Phase 8 (full QA) ✅ · Phase 9 (final delivery, README GitHub Pages guide) ✅. The only thing left is the USER adding photographs (see README §7) and listing them in `js/image-config.js`.

## 3. Folder structure
```
rubani-website/
├── index.html                  REAL homepage (Phase 3): opening sequence, hero, The Label, collection preview,
│                               reviews preview, Purchase Your Favourites, founders banner
├── pages/                      about, collection = REAL (Phase 4); testimonials, exhibitions = REAL (Phase 5).
│                               contact (Phase 6) and shipping/refund/privacy policy (Phase 7) = REAL.
│                               No stubs remain.
├── css/  style.css · animations.css · home.css (homepage only) · pages.css (inner pages, Phase 4) · responsive.css (must stay LAST)
├── js/   image-config.js · navigation.js · animations.js · main.js · home.js (homepage only) · gallery.js (inner pages, Phase 4)
├── assets/
│   ├── fonts/    italiana-latin-400, jost-latin-wght, tiro-devanagari-hindi-400 (.woff2, OFL)
│   ├── icons/    favicon.svg
│   └── images/   logo/(rubani-wordmark.svg, rubani-wordmark-ink.svg [no dot, used by the intro], logo-source.jpeg)
│                 hero/ about/ founders/ collections/<10 category folders>/ testimonials/ exhibitions/
│                 — empty, each holds an _ADD-PHOTOS-HERE.txt note so GitHub/ZIP keep the folder
├── DESIGN-SPEC.md  README.md  HANDOFF.md  PROGRESS-LOG.md  CONTINUATION-PROMPT.txt
├── _reference/             original brief, Novalux font sample, and the 3 design screenshots the user supplied
│                           (design-opening-animation-frames.png, design-homepage-a-top.png, design-homepage-b-bottom.png)
└── _recovered-originals/   untouched copies of the files recovered from the old account
```

## 4. How the files depend on each other
- index.html additionally loads `css/home.css` (between animations.css and responsive.css) and `js/home.js` (after main.js).
- about.html and collection.html additionally load `css/pages.css` (between animations.css and responsive.css) and `js/gallery.js` (after main.js). **Phase 5/6 pages must use the same two extra files and the same order.**
- Every page `<head>` loads `css/style.css` (tokens, base, components) → `css/animations.css` (reveals, page transition, reduced motion; uses style.css tokens) → `css/responsive.css` (overrides; must stay last), then `defer` scripts in this order: `image-config.js` → `navigation.js` → `animations.js` → `main.js`.
- **main.js runs last**: it builds header, footer and the floating WhatsApp button into `<div id="site-header">` / `<div id="site-footer">`, then calls `RubaniNav.init()` (navigation.js) and `RubaniAnim.init()` (animations.js).
- **Paths:** every page has `<body data-root="" data-page="…">` — `data-root` is `""` on index.html and `"../"` inside /pages. main.js and image-config.js prepend it, so everything is relative (works in a GitHub Pages sub-folder). `data-page` marks the active nav link (`home, about, collection, testimonials, exhibitions, contact`; policy pages use `policy`).
- **Single source of truth for contact details** = the `SITE` object at the top of `js/main.js` (phones, WhatsApp number + prefilled message, Instagram, address, opening time, directions URL, copyright). Page content can pull from it with `data-site-link="whatsapp|directions|map|instagram|phone1|phone2"` (sets href) and `data-site-text="phone1|phone2|instagram|address|opening"` (sets text) — use these in Phase 6 instead of hard-coding.
- **Menu structure** = the `NAV` array in main.js (anchors on collection.html / about.html: `#our-story #founders #suits #suits-stitched #suits-unstitched #fusion #co-ords #dresses #anarkalis #drape-sarees #kaftans #velvets #accessories #accessories-bags-potlis`). **The collection/about pages must use exactly these ids.**
- **Images:** `js/image-config.js` holds `window.RUBANI_IMAGES` (one block per gallery, keys: hero, about, story, founders, founders-banner, suits-stitched, suits-unstitched, fusion, co-ords, dresses, anarkalis, drape-sarees, kaftans, velvets, accessories-bags-potlis, testimonials, exhibitions) and the loader `window.RubaniImages` with `.entries(key)`, `.resolve(key)` (Promise → only photos that actually load), `.group(key)`, `.settings`. Gallery rendering is `js/gallery.js` (Phase 4, see §5d): put `<div class="gallery mosaic" data-gallery="KEY" data-lightbox="1" data-ph-label="Label"></div>` anywhere and it fills itself — placeholders when the list is empty, photos (with optional lightbox) when not.

## 5. Features completed (Phase 2) — all browser-tested (Playwright/Chromium, 1366px desktop + 390px touch)
- Design tokens, typography (Italiana / Jost / Tiro Devanagari self-hosted), base elements, `.container .section .eyebrow .dot .rule .lead .btn .btn--ghost .link-arrow .page-hero .ph .gallery .gallery__item` components.
- Traced SVG wordmark `assets/images/logo/rubani-wordmark.svg` (viewBox 905×322, black ink + maroon dot with gold ring). Dot position is baked in (above the final "i").
- Desktop nav: fixed header (transparent → cream + hairline after scrolling), hairline-draw hover, active page state, About Us ▾ and Collection ▾ dropdowns (hover, keyboard via caret button, Esc, focus-out, click-outside). Collection is a 2-column panel in the brief's exact order.
- Mobile nav (≤980px): left vertical drawer with accordion sub-menus, dim backdrop, closes on link tap / backdrop / Esc, locks page scroll, hides WhatsApp button while open.
- Footer exactly per brief (3 columns, no dividers, copyright line bottom of col 1; stacks on mobile). Floating **maroon** WhatsApp button (user choice; `--wa-bg` token).
- Scroll-reveal engine (fade, up, mask, stagger, image, line), page fade-in/out transitions, full `prefers-reduced-motion` support, skip-link, focus styles.
- Tested: all 9 pages load with 0 console errors/failed requests; desktop dropdown open on hover; keyboard caret + Esc; nav click to Testimonials sets active state; mobile drawer opens/closes, accordion works, tapping "Kaftans" goes to `collection.html#kaftans` and closes drawer; no horizontal scroll at 390px; WhatsApp and directions hrefs correct.

## 5b. Phase 3 — what was built (browser-tested: Chromium 1366px + 390px touch; 0 console errors)
- **Opening sequence** (`index.html` `.intro` block, `css/home.css` top section, `js/home.js` §1). Plays once per browser session (`sessionStorage` key `rubani-intro`), skippable ("Skip" / Esc), not at all under `prefers-reduced-motion`. Timeline in ms: wipe 350 → dot 1700 → tagline 2650 → flight 4150 (≈5.4 s total). State classes on `<html>`: `intro-pending` (running), `intro-flying`, `home-ready` (hero may animate); on `.intro`: `is-wipe is-dot is-tag is-flying is-static`. An inline `<head>` script decides before first paint whether the intro runs, and a 12 s timer guarantees the page can never stay locked. While it runs `#main`, header, footer and skip-link are `inert`.
- **Shared-element flight:** the intro wordmark is `rubani-wordmark-ink.svg` + a separately animated dot positioned in % of the 905×322 viewBox (dot centre 855,42; ring r37 / maroon r31 — identical to `rubani-wordmark.svg`). JS measures `.brand__mark` and animates `translate()+scale()` (FLIP) onto it; on `transitionend` the real mark appears and the overlay is removed in the same frame.
- **Hero**, **The Label**, **Collection preview** (6 tiles link to `collection.html#…`), **Google Reviews preview** (3 supplied reviews, exact text, 5 gold stars, names; no invented metadata), **Purchase Your Favourites** (3 whole-column links, subtle vertical dividers; WhatsApp + directions use `data-site-link`), **Woman Owned & Operated banner** (exact brief text; maroon, or photo + overlay when `founders-banner` has a photo; button → `about.html#founders`).
- **Photos on the homepage** all come from `js/image-config.js`: hero (all listed `hero` photos; crossfade if 2+), each tile (first existing photo of its gallery — Suits uses `suits-stitched`, then `suits-unstitched`), banner (`founders-banner`). Placeholders remain when no photo exists. Verified with generated sample photos in a throw-away copy.
- **Fixes/changes to earlier work (with reasons):** (1) `animations.js` — `data-reveal="image"` elements are now observed through their PARENT (Chromium never reports a fully `clip-path`-clipped element as visible, so image reveals never fired); (2) `image-config.js` — added `RubaniImages.first(keys)` (so the homepage doesn't download whole galleries to show one preview) and made the `founders-banner` example read `founders-banner.jpg` like the file header says; (3) the 10 collection category folders (and an `_ADD-PHOTOS-HERE.txt` in every image folder) now actually exist — empty folders vanish from ZIPs and GitHub; (4) `responsive.css` has a new HOME block at the end.

## 5c. Phase 4 — About Us + Collection (browser-tested: Chromium 1366px + 390px touch; 0 console errors, 0 failed requests, no sideways scroll)
**How it was built (and why):** the previous session tried to GENERATE the pages with a Python script that asserted paragraph counts; that kept failing and none of its output reached the checkpoint ZIP (checkpoint 03 still held the stubs). This time both pages are plain hand-written static HTML files — no generator, no assertions. Copy accuracy is checked afterwards by a separate read-only script that compares the page text with `_reference/ORIGINAL-MASTER-PROMPT.txt` §6.1–6.3: **24/24 copy lines present, in order.**
- `pages/about.html` — three sections with ids `#about` (page top), `#our-story`, `#founders`. About: heading + lead + 4 paragraphs beside a photo (`about` gallery, sticky on desktop). Our Story (tinted `--cream-deep` background so the sections differ): sticky heading left, text right, 3-photo offset strip (`story` gallery), closing triplet and **"This is रुबानी."** — the Devanagari word is maroon and reveals left→right via the existing `.story__final` CSS (verified it gets `.is-in`). Founders: two text/portrait rows (photos from `founders` gallery, offset 0 and 1), the emphasised sentence as a large pull-quote with a maroon vertical bar (`.emphasis`), closing line, button to the Collection.
- `pages/collection.html` — intro + anchor index, then 9 numbered categories in the brief's exact order with ids `suits, suits-stitched, suits-unstitched, fusion, co-ords, dresses, anarkalis, drape-sarees, kaftans, velvets, accessories, accessories-bags-potlis` (Suits has Stitched/Unstitched sub-headings; Accessories has Bags and Potlis). Each gallery = `data-gallery="<key>"` using the gallery key of the same name; closing WhatsApp CTA (`data-site-link="whatsapp"`).
- `js/gallery.js` — reads `data-gallery`; draws placeholders instantly (so the page height does not jump), then swaps in only the photos that really exist (missing files are skipped silently; verified with a deliberately missing file). Optional attributes: `data-offset`, `data-limit`, `data-placeholders`, `data-ph-label`, `data-lightbox="1"`. Lightbox: click/tap/Enter opens, ← → and swipe navigate, Esc/backdrop/× close, focus is trapped and returned to the photo, WhatsApp button hidden while open. After photos load, if the URL has a `#hash` the page re-jumps to it (photos change page height).
- `css/pages.css` — `.prose`, gallery tiles (`.gallery__cell` > `figure.gallery__item`), `.mosaic` (3-column editorial mosaic with cycling aspect ratios 4:5 / 2:3 / 1:1 / 3:4 — not identical squares), `.gallery--single/--portrait/--trio`, About/Story/Founders/Collection layouts, lightbox. Responsive rules are in the INNER PAGES block at the end of `responsive.css` (≤980: single column, mosaic 2 columns; ≤760: tighter, trio becomes 1 big + 2 small).
- Verified with generated sample photos in a throw-away copy (not shipped): photos render, 2-column mobile mosaic, lightbox open/prev/next/wrap/Esc/focus-return (desktop) and tap-open (mobile), nav dropdown links (Kaftans, Our Story, About the Founders) and direct `#accessories-bags-potlis` land with the heading just below the header.
- No changes were needed to `image-config.js`, `main.js`, `navigation.js` or `animations.js`.

## 5c-2. Phase 5 — Testimonials + Exhibitions (browser-tested: Chromium 1366px + 390px touch; 0 console errors, 0 failed requests, no horizontal scroll; checked empty AND with generated sample photos in a throw-away copy — not shipped)
Both pages are plain hand-written static HTML (no generator). They load `css/pages.css` + `js/gallery.js` exactly as §5d says. **No changes to Phases 1–4 files except appending new blocks** (pages.css §8–11, responsive.css PHASE 5 block) — `image-config.js`, `gallery.js`, `main.js`, etc. are untouched.
- `pages/testimonials.html` — hero "Testimonials" + in-page anchors; **Google Reviews** (`#google-reviews`): the 3 brief reviews, exact text (verified against the brief), names, five gold stars, no invented metadata; premium card layout (tinted cards, decorative quote mark, hairline above the name, maroon top line + lift on hover/focus); on ≤760px the row becomes a swipeable horizontal CSS scroll-snap carousel. **Happy Customers** (`#happy-customers`, tinted band): `data-gallery="testimonials"` with class `layered` — 3 offset columns, a thin gold offset frame behind each photo and a very slow 10 px float (disabled under reduced motion); lightbox on; 2 columns on mobile. 6 placeholders while empty.
- `pages/exhibitions.html` — hero "Exhibitions" + gold rule, then `data-gallery="exhibitions"` with class `editorial` — 12-column grid repeating a 5-photo pattern (wide, tall, three portraits), reveal + zoom + shadow on hover, lightbox on; 2 columns on mobile with the first photo full width. 5 placeholders while empty.
- **Adding photos:** put `testimonials1.jpg…` into `assets/images/testimonials/` and `exhibition1.jpg…` into `assets/images/exhibitions/`, then un-comment / add the filenames in the matching block of `js/image-config.js`. No HTML edit. Listed-but-missing files are skipped silently (tested).
- **No copy was invented:** the only text besides the brief's is page/section headings ("Testimonials", "Google Reviews", "Happy Customers", "Exhibitions") and the small eyebrow labels. The Exhibitions page has no intro line because the brief supplies none.
- Test notes: lightbox open / → / Esc / focus return verified; anchor links land below the header; Home → Testimonials → Exhibitions navigation and active-state work; mobile drawer lists Exhibitions.

## 5c-3. Phases 6–8 — Contact, Policies, QA (all browser-tested: Chromium 1366 / 820 / 390; 0 console errors, 0 failed requests, 0 horizontal scroll)
- `pages/contact.html` (plain static HTML; loads `pages.css`, no `gallery.js`, no photos): hero + 2×2 grid (Contact numbers · Instagram · Store address · Store timings) + **Get Directions** button. Only brief §10 content; labels are the brief's own headings. Values/hrefs come from `data-site-link` / `data-site-text` (SITE in main.js). Timings read "The store opens at 10:30 AM." — no closing time. No map embed, no form, no extra copy. CSS = `pages.css` §12 + PHASE 6 block in `responsive.css` (1 column ≤760px).
- `pages/shipping-policy.html`, `refund-policy.html`, `privacy-policy.html`: identical markup (hero + `.policy__body` + "Back to Home" link to `../index.html`). Text is the exact brief §14 wording; a read-only check confirmed **38/38 brief lines present** (5 + 2 + 31). Footer links open them; `data-page="policy"`. CSS = `pages.css` §13.
- **Phase 8 QA (script run against a local server):** all 9 pages × desktop/tablet/mobile = 27 loads with no console/page errors, no 4xx/failed requests, no sideways scroll, header + footer + WhatsApp button present, exactly one `<h1>`, no broken `<img>`, no "being prepared" text. Static check: 0 missing file references; every menu anchor in `NAV` exists on collection.html/about.html; no dead in-page anchors. About copy check: 24/24. Footer policy link and Back-to-Home click-through verified.
- Fixes made during Phase 6: the "store opens at …" line was splitting into three lines (flex) → `.contact__value--text { display:block }`; mobile padding aligned with the page heading. **No Phase 1–5 files were changed** (only appended blocks to pages.css/responsive.css).
- Checkpoints 06 and 07 were built in one session, so only `rubani-website-checkpoint-07.zip` (Phases 6+7) and the final ZIP exist; there is no separate checkpoint-06 ZIP.

## 5d. How to use the gallery system on new pages (Phase 5–6)
1. Add `<link rel="stylesheet" href="../css/pages.css">` before responsive.css and `<script defer src="../js/gallery.js"></script>` after main.js.
2. Add a div: `<div class="gallery mosaic" data-gallery="testimonials" data-lightbox="1" data-ph-label="Happy Customers"></div>` (keys: see §4). Nothing else is required.

## 6. Partially implemented
- `css/style.css`, `responsive.css`, `animations.css`: the recovered code was truncated; its missing parts were rewritten in Phase 2 (appended below the recovered content, headed "PHASE 2"). Recovered section of responsive.css was completed (`.dropdown, .dropdown--wide {…}`). Homepage styles are in `css/home.css` (+ HOME block in responsive.css). Page styles for About and Collection are in `css/pages.css` (+ INNER PAGES block in responsive.css). Testimonials/Exhibitions styles are in `css/pages.css` §8–11 (+ PHASE 5 block in responsive.css). Contact styles = pages.css §12 (+ PHASE 6 block in responsive.css); policy styles = pages.css §13.
- Wide breakpoints ≥1700, ≤1200, ≤980, ≤760, ≤520 exist; per-page responsive rules will be added with each page.

## 7. Not yet implemented
Nothing required. The brief's optional cursor interaction was not built. Photographs are supplied by the user.

## 8. Known issues / notes
- Homepage intro copy/sections are drafted from the user's earlier design screenshots: hero supporting line, The Label paragraph, "Kind words" heading and the Purchase option sub-lines are NOT from the brief — user may edit them in index.html.
- Home page sections are visible only after scrolling (scroll reveals); full-page screenshots must scroll first.
- Brief says Purchase → banner → footer; the old screenshot had banner → Purchase. Brief followed (swap = move two `<section>` blocks in index.html).
- Review cards have no "Google Review" sub-label (brief forbids invented metadata); reviews page (Phase 5) follows the same rule.
- Collection dropdown column break puts "Anarkalis" at top of column 2 (order still correct). Cosmetic; could set explicit break.
- Page transitions use a 320 ms fade-out before navigating (skipped for same-page anchors and reduced-motion).
- Header/footer are injected by JS (so contact details live in one place). Without JavaScript pages show the `<noscript>` link row only. Crawlers that run JS see everything.
- Not yet verified: Safari/iOS real devices, tablet landscape 981–1100px hover behaviour (only emulated), screen-reader testing.

- **Phase 4 items — RESOLVED by the user (checkpoint 05 chat):** the bold Founders sentence stays as the pull-quote; the Collection intro line, "Found something you love?" + WhatsApp button and the About-page "Explore the Collection" button stay exactly as they are; founder photo spaces stay blank (no names attached, no mother/daughter identification) until the user adds photos.
- Collection placeholders: 3 per category (each page shows 3 "photograph coming soon" tiles until photos are listed in image-config.js). About: 1 + 3 + 2 placeholders.
- Unverified: real Safari/iOS, screen-reader pass, very large (>1700px) screens on the new pages.
- Process lesson (previous session): do not write pages through a generator script with strict assertions — write static HTML directly and check copy with a separate read-only script (saved as `_reference/verify_about_copy.py` — run `python3 _reference/verify_about_copy.py` from the project folder).

## 9. Design & technical decisions (and discrepancies)
1. Display font = **Italiana** (Novalux Variable Black is commercial and no file was supplied). Wordmark is a traced SVG, so the logo itself is exact. If the user supplies licensed Novalux files: add @font-face, change `--font-display`.
2. Maroon dot sits **above the final "i"** (logo + DESIGN-SPEC) rather than "after the word" (brief) — **to confirm with user.**
3. Image folders use `collections/<category>/` (recovered config) rather than brief's `collection/`.
4. Tagline text uses "and" (brief) although the logo image shows "&".
5. `image-config.js`: recovered header promised "most names already listed". Phase 2 lists **none active** (examples are commented out with `//`) so a site with no photos produces no 404 console errors; the loader still silently skips any listed-but-missing file. Entries may be a bare filename (folder auto-added) or a full path.
6. No closing time is shown anywhere ("Opens at 10:30 AM" only). Footer/contact use the exact brief address (fixed in 02b).
7. Directions link = `https://www.google.com/maps/dir/?api=1&destination=29.4262991,76.9768674` (no origin → Google uses the visitor's location).
8. WhatsApp link has a prefilled greeting (editable in `SITE.whatsappMessage`).
9. Footer columns carry a small "Policies" label; column 3 heading is "Contact Us" (per brief). Accessories has ONE subsection "Bags and Potlis" (`#accessories-bags-potlis`, one folder `accessories/`) per brief.
10. Fonts self-hosted from Fontsource packages (OFL); no external requests at runtime.

## 10. Assets
Included: logo JPEG + traced SVG wordmark, favicon, 3 fonts.
**Still needed from the user:** About Us / Our Story / Founders copy (else DRAFT text) · policy wording (else DRAFT) · all photographs (hero, about/story, founders + founders banner, every collection category, happy customers, exhibitions) · optional: transparent PNG/SVG of the logo, Novalux licence files · answers on discrepancy #2.

## 10b. Decisions confirmed by the user (new chat, 8 Dec 2026)
- Maroon dot stays **above the final "i"** (discrepancy #2 resolved).
- **Wait for the user's photographs before building Phase 3** (hero art direction depends on them). Needed: hero shots (1–3), founders banner, a few collection shots; others can follow.
- Brief fixes applied in 02b: footer column 3 heading "Contact Us"; address now exactly as in brief (no ", India."); Accessories has one subsection "Bags and Potlis" (`#accessories-bags-potlis`, gallery key `accessories-bags-potlis`, folder `accessories/`).
- Note: `DESIGN-SPEC.md` is the recovered, TRUNCATED original (ends at §5 step 3). Sections for hero, home, galleries etc. were never recovered; this file and the brief are the authority.
- Still open: footer phone numbers display as "+91 90505 73273"; brief footer lists them as "9050573273 / 9729243000" (both tel: links work). Left unchanged unless user asks.

## 11. Exact next steps (project is finished — user actions)
1. Upload the folder contents to GitHub and enable Pages (README §6).
2. Add photographs to `assets/images/...` with the filenames in `js/image-config.js`, un-comment/add those filenames there (README §3, §7). No HTML edits are needed.
3. With real photos in place, glance at each gallery on desktop and mobile — tiles crop with `object-fit: cover`, so very wide/tall photos may need a different crop (tune `--r` aspect ratios in `css/pages.css`).
4. Optional: confirm the open notes in §8/§10 (footer phone number display format; licensed Novalux font). Not verified: real Safari/iOS devices, screen-reader pass.

## 12. Run & test
- Open `index.html` by double-clicking, or (better) in the project folder run `python3 -m http.server 8000` and visit http://localhost:8000.
- Test: resize to <980px for the drawer; Tab through the nav; toggle OS "reduce motion"; check DevTools console is empty.

## 13. Continuing in another Claude chat
The user's mandatory continuity rules (complete folder, runnable at every checkpoint, ZIP of the ENTIRE project per phase, usage-limit protocol) are saved in `_reference/CONTINUITY-REQUIREMENTS.txt` — read and obey them.
Upload the checkpoint ZIP, paste `CONTINUATION-PROMPT.txt`. The new chat must read this file first, then PROGRESS-LOG.md, then `_reference/ORIGINAL-MASTER-PROMPT.txt`.
