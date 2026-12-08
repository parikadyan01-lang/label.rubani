# Label Rubani website

A plain HTML + CSS + JavaScript website. No installs, no build step. **Everything is inside this one folder** — that is the folder you upload to GitHub.
Status: **complete (final delivery, checkpoint 09)** — all pages are built: Home, About Us, Collection, Testimonials, Exhibitions, Contact Us and the three policy pages. Only your photographs are still to be added.

## 1. Open it on your computer
Easiest: double-click `index.html`.
Better (so everything behaves exactly like the real website): open a terminal in this folder and run `python3 -m http.server 8000`, then visit http://localhost:8000 in your browser.

## 2. What is in the folder
- `index.html` — the home page. `pages/` — every other page.
- `css/` — how it looks. `js/` — how it behaves.
- `js/image-config.js` — **the list of all photographs** (see below).
- `js/main.js` — **contact details and the menu** (see below).
- `assets/images/` — your photos, one sub-folder per section. `assets/fonts/` — fonts. `assets/icons/` — favicon.
- `HANDOFF.md`, `PROGRESS-LOG.md`, `CONTINUATION-PROMPT.txt` — notes for continuing the project in another Claude chat.

## 3. Adding or replacing photographs
1. Put the photo in the matching folder, e.g. `assets/images/collections/fusion/fusion1.jpg`. Use lowercase names, no spaces. Keep photos around 1600px wide and under ~400 KB (squoosh.app is free).
2. Open `js/image-config.js`, find the block for that gallery (e.g. `"fusion"`), and either remove the `//` in front of the matching line or add a new line: `"fusion5.jpg",` (keep the comma).
3. Save, then refresh the page. To hide a photo, delete its line or put `//` in front.
Gallery names: hero, about, story, founders, founders-banner, suits-stitched, suits-unstitched, fusion, co-ords, dresses, anarkalis, drape-sarees, kaftans, velvets, accessories-bags-potlis, testimonials, exhibitions.
(About Us, Collection, Testimonials and Exhibitions already show these galleries.)

## 4. Changing contact details
Open `js/main.js`. At the very top is a block called `SITE` with the phone numbers, WhatsApp number, Instagram, address and opening time. Change them there once and the header/footer/buttons update everywhere. Keep the quotation marks and commas.

## 5. Changing the menu
Also in `js/main.js`, the `NAV` list.

## 6. Publishing on GitHub Pages (step by step)
1. Create a free account at github.com and click **New repository**. Name it (e.g. `rubani-website`), keep it **Public**, click **Create repository**.
2. Click **uploading an existing file**. Open this project folder on your computer and drag the **contents** of the folder (`index.html`, `pages`, `css`, `js`, `assets`, and the other files) into the browser window — `index.html` must end up at the top level of the repository, not inside an extra folder. Click **Commit changes**.
   - Tip: GitHub's web upload accepts folders by drag-and-drop. If a folder does not upload, use GitHub Desktop instead.
3. Go to the repository **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick branch **main** and folder **/ (root)**, then **Save**.
4. Wait 1–3 minutes. The address appears at the top of the Pages screen, normally `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
5. All paths in the site are relative, so it works inside that sub-folder address and also on a custom domain.
6. To update the site later, upload the changed files to the repository (same names replace the old ones); the site refreshes within a minute or two. Hard-refresh (Ctrl+Shift+R) if you still see the old version.
7. The folders `_reference/` and `_recovered-originals/` are private working notes. They are harmless if uploaded, but you can leave them out of the repository.

## 7. What you still need to supply (photographs only)
No text or code is missing. Place the files in these folders, then list the filenames in `js/image-config.js` (section 3). Until then each space shows a quiet "Photograph coming soon" tile.
- `assets/images/hero/` — hero1.jpg (optionally hero2.jpg, hero3.jpg)
- `assets/images/about/` — about1.jpg, about2.jpg, story1.jpg … story3.jpg
- `assets/images/founders/` — founder1.jpg, founder2.jpg, founders-banner.jpg (wide banner photo)
- `assets/images/collections/<category>/` — suits-stitched, suits-unstitched, fusion, co-ords, dresses, anarkalis, drape-sarees, kaftans, velvets, accessories (Bags and Potlis): `fusion1.jpg`, `co-ord1.jpg`, `dress1.jpg` … as listed in `image-config.js`
- `assets/images/testimonials/` — testimonials1.jpg, testimonials2.jpg …
- `assets/images/exhibitions/` — exhibition1.jpg, exhibition2.jpg …
Optional: licensed Novalux font files (the site uses the free look-alike Italiana) and a transparent logo file.

## Homepage photos (added in checkpoint 03)
The homepage needs no HTML edits for photos — everything comes from `js/image-config.js`:
- **Hero photo(s):** put `hero1.jpg` (and optionally `hero2.jpg`, `hero3.jpg` — they crossfade) in `assets/images/hero/` and un-comment their lines in the `"hero"` block. Portrait photos (about 4:5) work best.
- **Collection tiles:** each tile shows the FIRST listed photo of its category (Suits uses `suits-stitched`, then `suits-unstitched`). Adding photos to a category's gallery automatically updates its tile.
- **Founders banner:** put `founders-banner.jpg` in `assets/images/founders/` and un-comment its line in the `"founders-banner"` block (a wide photo; the faces should sit in the upper-middle). A dark overlay is added automatically for readable text.
- **Opening animation:** plays once per browser session. To watch it again, open the site in a new private window (or clear this site's session storage). Visitors can press Skip or Esc.
- **Every folder under `assets/images/`** already exists and holds a small `_ADD-PHOTOS-HERE.txt` so GitHub keeps it — drop your photos next to it.

## About Us and Collection pages (added in checkpoint 04)
- **Photos need no HTML edits.** The About page uses galleries `about` (1 photo), `story` (3 photos) and `founders` (2 portraits). The Collection page uses one gallery per category (`suits-stitched`, `suits-unstitched`, `fusion`, `co-ords`, `dresses`, `anarkalis`, `drape-sarees`, `kaftans`, `velvets`, `accessories-bags-potlis`). Add the file to its folder and its filename to `js/image-config.js` (section 3 above). Until then, tasteful "photograph coming soon" tiles are shown. Photos on the Collection page open full-screen when clicked.
- **Changing the wording** of the About Us page: open `pages/about.html` and edit the text between the tags (keep the `<p>` and `</p>`).
- **Changing which Founders sentence is emphasised:** in `pages/about.html`, move `class="emphasis"` and the `<strong>…</strong>` to another paragraph.
- **Ids that the menu links to** (do not rename): about.html → `our-story`, `founders`; collection.html → `suits`, `suits-stitched`, `suits-unstitched`, `fusion`, `co-ords`, `dresses`, `anarkalis`, `drape-sarees`, `kaftans`, `velvets`, `accessories`, `accessories-bags-potlis`.

## Testimonials and Exhibitions pages (added in checkpoint 05)
- `pages/testimonials.html` — Google Reviews (the three supplied reviews) + Happy Customers photo gallery. `pages/exhibitions.html` — editorial exhibition gallery.
- Add photos: copy `testimonials1.jpg, testimonials2.jpg …` into `assets/images/testimonials/` and `exhibition1.jpg, exhibition2.jpg …` into `assets/images/exhibitions/`, then list the filenames in the `"testimonials"` / `"exhibitions"` blocks of `js/image-config.js` (remove the `//` in front of the examples, add more lines for more photos). No HTML editing. Until then the pages show "Photograph coming soon" placeholders.

## Contact Us and policy pages (added in checkpoints 06–07)
- `pages/contact.html` — contact numbers (tel: links), Instagram, store address, store timings ("The store opens at 10:30 AM." — no closing time) and a **Get Directions** button. It contains no photographs. All values are read from the `SITE` block at the top of `js/main.js` (section 4 above), so changing a number there updates the Contact page, footer and buttons together.
- `pages/shipping-policy.html`, `pages/refund-policy.html`, `pages/privacy-policy.html` — the exact policy wording from the brief, each with a "Back to Home" link. To edit wording, change the text between the tags in the page's `policy__body` block.
