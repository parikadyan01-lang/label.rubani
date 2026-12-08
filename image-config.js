/* ==========================================================================
   LABEL RUBANI — image-config.js
   THE ONE PLACE TO MANAGE EVERY PHOTOGRAPH ON THE WEBSITE.

   ────────────────────────────  HOW IT WORKS  ────────────────────────────
   1. Copy your photograph into the matching folder inside /assets/images/.
   2. Add its filename to the matching list below: remove the // in front of an
      example line, or add a new line. Only list photos you have really added.
      (Listing a file that is not there is harmless — it is skipped — but the
       browser console will show a grey "404" note for it.)
   3. Commit + push to GitHub. Done. No HTML or CSS changes are ever needed.

   ───────────────────────────  THE GOLDEN RULES  ─────────────────────────
   • Paths are written from the website's ROOT folder, WITHOUT a leading "/":
         "assets/images/collections/fusion/fusion1.jpg"      ✔
         "/assets/images/collections/fusion/fusion1.jpg"     ✘ (breaks on GitHub Pages)
         "../assets/images/..."                              ✘ (the site adds this itself)
     The same path works from every page, including the ones inside /pages.
   • File names are case-sensitive on GitHub Pages: "Fusion1.JPG" is not
     "fusion1.jpg". Use lowercase, no spaces.
   • .jpg, .jpeg, .png and .webp all work — just write the real extension.
   • Photos are shown in the order they are listed.
   • A listed file that doesn't exist is silently skipped (no broken-image
     icons, no gaps). If a section has NO photos at all yet, elegant
     placeholder tiles are shown instead (see settings below).
   • You can write just the filename ("fusion1.jpg") — the folder is added for you —
     or the full path from the site root, as shown in the examples.
   • To ADD a photo beyond the ones already listed, add a new line:
         "assets/images/collections/fusion/fusion9.jpg",
     (keep the comma at the end of each line except — optionally — the last).
   • To REMOVE or HIDE a photo, delete its line (or put // in front of it).
   • Tip: keep photos around 1600px on the long edge and under ~400 KB
     (use squoosh.app) so the site stays fast on mobile data.

   ──────────────────────  FOLDER  →  SUGGESTED FILE NAMES  ───────────────
   assets/images/hero/                          hero1.jpg … hero3.jpg
   assets/images/about/                         about1.jpg, about2.jpg, story1.jpg … story3.jpg
   assets/images/founders/                      founder1.jpg, founder2.jpg, founders-banner.jpg
   assets/images/collections/suits-stitched/    suit-stitched1.jpg, suit-stitched2.jpg …
   assets/images/collections/suits-unstitched/  suit-unstitched1.jpg …
   assets/images/collections/fusion/            fusion1.jpg …
   assets/images/collections/co-ords/           co-ord1.jpg …
   assets/images/collections/dresses/           dress1.jpg …
   assets/images/collections/anarkalis/         anarkali1.jpg …
   assets/images/collections/drape-sarees/      saree1.jpg …
   assets/images/collections/kaftans/           kaftan1.jpg …
   assets/images/collections/velvets/           velvet1.jpg …
   assets/images/collections/accessories/       bag1.jpg …   (Bags and Potlis)
   assets/images/testimonials/                  testimonials1.jpg …
   assets/images/exhibitions/                   exhibition1.jpg …
   ========================================================================== */

/* ==========================================================================
   THE IMAGE LISTS  (edit below this line)
   Each block = one gallery. "files" is the list of photos, shown in order.
   Lines starting with // are examples that are switched OFF — remove the //
   once the photo is in its folder.
   ========================================================================== */
window.RUBANI_IMAGES = {

  settings: {
    placeholderCount: 6,                 // how many "photo coming soon" tiles an empty gallery shows
    placeholderLabel: "Photograph coming soon"
  },

  "hero": {
    label: "Hero images",
    folder: "assets/images/hero",
    alt: "Label Rubani — curated fashion and lifestyle for her",
    files: [
      // "hero1.jpg",
      // "hero2.jpg",
      // "hero3.jpg",
    ]
  },

  "about": {
    label: "About page images",
    folder: "assets/images/about",
    alt: "Label Rubani boutique",
    files: [
      // "about1.jpg",
      // "about2.jpg",
    ]
  },

  "story": {
    label: "Our Story images",
    folder: "assets/images/about",
    alt: "The Label Rubani story",
    files: [
      // "story1.jpg",
      // "story2.jpg",
      // "story3.jpg",
    ]
  },

  "founders": {
    label: "Founder portraits",
    folder: "assets/images/founders",
    alt: "The founders of Label Rubani, Sonal and Reena",
    files: [
      // "founder1.jpg",
      // "founder2.jpg",
    ]
  },

  "founders-banner": {
    label: "Founders banner (full-width background)",
    folder: "assets/images/founders",
    alt: "Sonal and Reena, founders of Label Rubani",
    files: [
      // "founders-banner.jpg",   // the ONE photo behind the homepage "Woman Owned & Operated" banner
    ]
  },

  "suits-stitched": {
    label: "Suits — Stitched",
    folder: "assets/images/collections/suits-stitched",
    alt: "Stitched suit from the Label Rubani collection",
    files: [
      // "suit-stitched1.jpg",
      // "suit-stitched2.jpg",
      // "suit-stitched3.jpg",
      // "suit-stitched4.jpg",
    ]
  },

  "suits-unstitched": {
    label: "Suits — Unstitched",
    folder: "assets/images/collections/suits-unstitched",
    alt: "Unstitched suit from the Label Rubani collection",
    files: [
      // "suit-unstitched1.jpg",
      // "suit-unstitched2.jpg",
      // "suit-unstitched3.jpg",
      // "suit-unstitched4.jpg",
    ]
  },

  "fusion": {
    label: "Fusion",
    folder: "assets/images/collections/fusion",
    alt: "Fusion wear from the Label Rubani collection",
    files: [
      // "fusion1.jpg",
      // "fusion2.jpg",
      // "fusion3.jpg",
      // "fusion4.jpg",
    ]
  },

  "co-ords": {
    label: "Co-ords",
    folder: "assets/images/collections/co-ords",
    alt: "Co-ord set from the Label Rubani collection",
    files: [
      // "co-ord1.jpg",
      // "co-ord2.jpg",
      // "co-ord3.jpg",
      // "co-ord4.jpg",
    ]
  },

  "dresses": {
    label: "Dresses",
    folder: "assets/images/collections/dresses",
    alt: "Dress from the Label Rubani collection",
    files: [
      // "dress1.jpg",
      // "dress2.jpg",
      // "dress3.jpg",
      // "dress4.jpg",
    ]
  },

  "anarkalis": {
    label: "Anarkalis",
    folder: "assets/images/collections/anarkalis",
    alt: "Anarkali from the Label Rubani collection",
    files: [
      // "anarkali1.jpg",
      // "anarkali2.jpg",
      // "anarkali3.jpg",
      // "anarkali4.jpg",
    ]
  },

  "drape-sarees": {
    label: "Drape Sarees",
    folder: "assets/images/collections/drape-sarees",
    alt: "Drape saree from the Label Rubani collection",
    files: [
      // "saree1.jpg",
      // "saree2.jpg",
      // "saree3.jpg",
      // "saree4.jpg",
    ]
  },

  "kaftans": {
    label: "Kaftans",
    folder: "assets/images/collections/kaftans",
    alt: "Kaftan from the Label Rubani collection",
    files: [
      // "kaftan1.jpg",
      // "kaftan2.jpg",
      // "kaftan3.jpg",
      // "kaftan4.jpg",
    ]
  },

  "velvets": {
    label: "Velvets",
    folder: "assets/images/collections/velvets",
    alt: "Velvet outfit from the Label Rubani collection",
    files: [
      // "velvet1.jpg",
      // "velvet2.jpg",
      // "velvet3.jpg",
      // "velvet4.jpg",
    ]
  },

  "accessories-bags-potlis": {
    label: "Accessories — Bags and Potlis",
    folder: "assets/images/collections/accessories",
    alt: "Bag or potli from the Label Rubani collection",
    files: [
      // "bag1.jpg",
      // "bag2.jpg",
      // "potli1.jpg",
      // "potli2.jpg",
    ]
  },

  "testimonials": {
    label: "Happy Customers gallery",
    folder: "assets/images/testimonials",
    alt: "Happy Label Rubani customer",
    files: [
      // "testimonials1.jpg",
      // "testimonials2.jpg",
      // "testimonials3.jpg",
      // "testimonials4.jpg",
      // "testimonials5.jpg",
      // "testimonials6.jpg",
    ]
  },

  "exhibitions": {
    label: "Exhibitions gallery",
    folder: "assets/images/exhibitions",
    alt: "Label Rubani at an exhibition",
    files: [
      // "exhibition1.jpg",
      // "exhibition2.jpg",
      // "exhibition3.jpg",
      // "exhibition4.jpg",
      // "exhibition5.jpg",
      // "exhibition6.jpg",
    ]
  },

};

/* ==========================================================================
   DO NOT EDIT BELOW THIS LINE — the loader that reads the lists above.
   RubaniImages.entries(key)  → every listed photo as {src, alt}
   RubaniImages.resolve(key)  → Promise of only the photos that really exist
   RubaniImages.first(keys)   → Promise of the first photo that exists (key or list of keys), or null
   RubaniImages.group(key)    → the settings block (label, folder, alt)
   ========================================================================== */
window.RubaniImages = (function () {
  "use strict";
  var DATA = window.RUBANI_IMAGES;

  function root() { return (document.body && document.body.getAttribute("data-root")) || ""; }

  function entries(key) {
    var g = DATA[key];
    if (!g || !g.files) return [];
    return g.files.map(function (f) {
      var o = typeof f === "string" ? { file: f } : f;
      var path = o.file.indexOf("/") > -1 ? o.file : g.folder + "/" + o.file;
      return { src: root() + path, alt: o.alt || g.alt || "", key: key };
    });
  }

  function probe(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(true); };
      img.onerror = function () { resolve(false); };
      img.src = src;
    });
  }

  function resolve(key) {
    var list = entries(key);
    return Promise.all(list.map(function (e) { return probe(e.src); })).then(function (ok) {
      return list.filter(function (e, i) { return ok[i]; });
    });
  }

  // first(keys) -> Promise of the FIRST listed photo (across one key or a list of keys) that really exists, or null.
  // Used by the homepage so it does not download whole galleries just to show one preview photo.
  function first(keys) {
    var list = [];
    [].concat(keys).forEach(function (k) { list = list.concat(entries(k)); });
    return new Promise(function (done) {
      var i = 0;
      (function next() {
        if (i >= list.length) return done(null);
        var e = list[i++];
        probe(e.src).then(function (ok) { if (ok) done(e); else next(); });
      })();
    });
  }

  return { entries: entries, resolve: resolve, first: first, group: function (k) { return DATA[k] || null; }, settings: DATA.settings };
})();
