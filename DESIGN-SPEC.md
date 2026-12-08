# Label Rubani — Design Specification

## 0. A note on the reference websites
The five reference websites could only be fetched as plain page text in the build environment (no rendered visuals, CSS or JavaScript). They were therefore **not** studied visually and nothing here claims to replicate them. The brief's own descriptions drove the decisions below; the transition, review and gallery patterns are original interpretations of what the brief asks for.

## 1. Visual direction
A contemporary Indian luxury label with an editorial voice: generous cream space, one large display serif, small letter-spaced sans labels, and photography doing the heavy lifting. Maroon is reserved for emphasis (links, buttons, the signature dot, one word in the hero, the Devanagari word). Gold appears only as hairlines, the ring around the dot and tiny star icons. Nothing decorative is added for its own sake — the only recurring motif is the logo's **maroon dot with a gold ring**, which reappears as the favicon, the placeholder mark, the hero accent and the dot above the Devanagari word.

## 2. Colour system
| Token | Value | Use |
|---|---|---|
| `--cream` | #F8E8D8 | Page background (dominant) |
| `--cream-deep` | #F0DAC3 | Tint of cream only: image placeholders, quiet surfaces |
| `--maroon` | #8C1A2B | Buttons, hover/active states, key words, dot |
| `--black` | #111111 | Headings and body copy |
| `--gold` | #C8A26C | Hairlines, dot ring, star icons (never small body text — contrast is too low) |

## 3. Typography system (3 families)
| Role | Family | Notes |
|---|---|---|
| Display / headings | **Italiana** (self-hosted) | Novalux Variable Black is a commercial font, so its file cannot be bundled. Italiana is a free high-contrast editorial serif whose thin hairlines and straight-legged *R* are the closest free match to the Novalux sample. The **wordmark itself is not a font**: it is traced from the supplied logo to SVG, so it is exact. |
| Body / labels | **Jost** (variable, self-hosted) | Restrained geometric sans; labels are uppercase with 0.18–0.24em tracking. |
| Hindi | **Tiro Devanagari Hindi** (self-hosted) | A high-contrast Devanagari serif that sits comfortably beside Italiana. |

Scale (fluid): hero `clamp(3rem, 6.4vw, 6.6rem)`, H2 `clamp(2.1rem, 4.2vw, 3.75rem)`, H3 `clamp(1.5rem, 2.4vw, 2.1rem)`, lead `clamp(1.15rem, 1.6vw, 1.45rem)`, body 17px, labels 12px.

## 4. Navigation
* **Desktop (>980px):** fixed bar. Wordmark left; Home · About Us ▾ · Collection ▾ · Testimonials · Exhibitions · Contact Us right. Hover = hairline draws left→right in maroon; current page = maroon + persistent line. Dropdown panels open on hover, keyboard focus or the caret button (`aria-expanded`); Esc closes.
* **About Us ▾** → Our Story, About the Founders (anchors on `about.html`).
* **Collection ▾** → Suits (Stitched, Unstitched), Fusion, Co-ords, Dresses, Anarkalis, Drape Sarees, Kaftans, Velvets, Accessories (Bags and Potlis) — anchors on `collection.html`, in the brief's exact order.
* **Mobile (≤980px):** compact top bar (wordmark + menu button). The menu is a **vertical drawer along the left edge** (max 330px wide) with accordion sub-menus; the page stays visible and dimmed beside it, and the drawer closes on link tap, backdrop tap or Esc.

## 5. Opening sequence (home page, once per browser session)
1. Cream screen. *Rubani* is written letter by letter (each letter wipes in left→right, 170ms stagger).
2. The maroon dot drops in above the final letter, settles with a small rebound and a gold ring ripple.
3. A short gold rule draws, then "Curated Fashion and Lifestyle for Her" fades up beneath.
---
## 6. Homepage & opening sequence — as built in Phase 3 (reconstructed; the original text of §5 onwards was lost)
Visual references saved in `_reference/`: `design-opening-animation-frames.png` (the opening sequence, 6 frames), `design-homepage-a-top.png` and `design-homepage-b-bottom.png` (homepage layout).

**Opening sequence** (first visit per browser session; never replays; skippable via "Skip" bottom-right or Esc; skipped entirely with reduced motion)
1. Cream screen, wordmark centred (≈60vw, max 620px). Letters wipe in left → right (1.35 s).
2. The maroon dot (gold ring) drops above the final "i", rebounds, a gold ring ripples out.
3. A gold rule draws from the centre outward with a small gold lotus, then "CURATED FASHION AND LIFESTYLE FOR HER" fades up in small gold capitals.
4. Tagline and rule fade away; the wordmark flies (FLIP, 1.2 s, `--ease-flip`) onto the header's top-left mark while the cream veil fades and the nav fades in. On landing the real header mark replaces the flying copy in the same frame. The hero then rises in.

**Homepage order** (brief §11–13 wins over the old screenshot, which had the banner above Purchase): Hero → The Label → The Collection (6 tiles: Suits, Fusion, Co-ords, Dresses, Anarkalis, Drape Sarees) → Google Reviews "Kind words" (the 3 supplied reviews) → Purchase Your Favourites (3 options, hairline dividers) → Woman Owned & Operated banner (maroon; photo + dark overlay when `founders-banner` has a photo) → footer.
**Hero:** eyebrow "Panipat, Haryana"; H1 "Curated fashion and lifestyle, *for her.*" ("for her." in maroon); one supporting line; buttons "Explore the Collection" (solid maroon) + "Chat on WhatsApp" (outline); portrait photo on the right (placeholder until hero photos exist; 2+ photos crossfade every 5.5 s).
**Mobile:** hero stacks (text, buttons full width, then photo); tiles 2 columns; reviews 1 column; Purchase options stack with horizontal hairlines; banner background positioned high so faces stay visible.
