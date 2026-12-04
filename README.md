# High Arctic Good News

High Arctic Good News (https://higharcticgoodnews.ca/) is a simple, lightweight Gospel website based in Pond Inlet, Nunavut, with Bible verses in English and Inuktitut syllabics, Gospel videos, and printable verse images.

Static HTML/CSS/JavaScript hosted on GitHub Pages. No build step.

Built and maintained by [From Gravel Hill Enterprises](https://fromgravelhill.ca/).

## Pages

| Path | Page |
|---|---|
| `index.html` | Home page |
| `gospel/` | The Gospel explained (English and Inuktitut) |
| `verses/` | Verse list (also sets the Previous/Next order of verse pages) |
| `v/<verse>/` | Individual verse pages (7) |
| `videos/` | Video list |
| `video/<video>/` | Individual video pages (3) |
| `contact/` | Contact information (tap to email or call) |
| `privacy/` | Privacy notice (Google Analytics, YouTube, offline copies) |
| `offline.html` | Shown when offline and the page wasn't saved (hidden from search) |
| `404.html` | Page not found |
| `originals.html` | Original photo gallery (private link only; hidden from search) |
| `printables.html` | Printable verse images (private link only; hidden from search) |

`originals.html` and `printables.html` are intentionally not linked from any other page.

## Folders and key files

| Path | Purpose |
|---|---|
| `assets/css/site.css` | All site styles (light and dark mode, menu, galleries, video player) |
| `assets/js/analytics.js` | Google Analytics 4 (Measurement ID is set here) |
| `assets/js/offline.js` | Turns on offline support (registers `sw.js`) |
| `assets/js/video.js` | Click-to-play YouTube videos |
| `assets/js/verse-nav.js` | Keeps verse Previous/Next links in step with the verse list |
| `assets/icons/` | Favicon and app icons |
| `assets/img/` | Page photos (`-900` and `-1600` sizes, each as `.jpg` and `.webp`) |
| `assets/img/social/` | Share images for each verse page (1200×630) |
| `assets/img/social-card.jpg` | Share image for all other pages |
| `assets/img/Originals/`, `8.5x11/`, `5x7/` | Original photo gallery files |
| `assets/img/thumbnails/` | Gallery thumbnails |
| `assets/img/previews/` | 1600px gallery previews shown in the lightbox |
| `assets/img/Printables/` | Printable verse images |
| `assets/img/qr_higharcticgoodnews*.png` | QR codes (keep: used for printed material) |
| `sw.js` | Offline support (must stay in the root folder, see below) |
| `manifest.webmanifest` | "Save as app" settings (name, icons, colours) |
| `favicon.ico` | Icon for older browsers and search results |
| `sitemap.xml`, `robots.txt` | For search engines |
| `CNAME` | Custom domain for GitHub Pages |

## Features

### Google Analytics

`assets/js/analytics.js` loads Google Analytics 4. It only runs on higharcticgoodnews.ca, not when testing on your own computer. Ad personalization and Google signals are turned off.

Custom events:
- `image_open`: a picture opened on the Printables or Originals page
- `video_play`: Play tapped on a video

Visits from the installed app show with `?source=app` on the page address.

### Save as app (Android / iPhone)

`manifest.webmanifest` and the icons in `assets/icons/` let visitors install the site:
- Android (Chrome): menu ⋮ → "Install app" or "Add to Home screen"
- iPhone (Safari): Share → "Add to Home Screen"

### Offline support

`sw.js` (a service worker) saves the main pages, styles and photos on the visitor's device after their first visit.

- Pages always load from the live site first.
- If the live site hasn't answered within 5 seconds, or there is no connection, the saved copy is shown and quietly updated when the live copy arrives.
- To change the wait time, edit `TIMEOUT_MS` near the top of `sw.js` (5000 = 5 seconds).
- Pages that haven't been saved show `offline.html`.
- Printables, Originals and their images are never saved offline.

`sw.js` must stay in the root folder. A service worker can only work for the folder it is in and the folders below it. In `assets/js/` it could only handle files in that folder, not the pages.

### Structured data (search engines)

Each public page has a `<script type="application/ld+json">` block in its `<head>` that tells Google what the page is:
- Home: the site (WebSite) and its publisher (Organization)
- Section pages: breadcrumbs (Home › Section)
- Verse pages: breadcrumbs plus page details
- Video pages: breadcrumbs plus video details (title, description, thumbnail, upload date, length), which can show the video with a thumbnail in Google results

Check a page with Google's Rich Results Test: https://search.google.com/test/rich-results

### Videos

Video pages show the YouTube thumbnail with a play button. The YouTube player loads only when Play is tapped, which saves data on slow connections. Videos use YouTube's privacy-enhanced mode.

### Photos

Page photos have a `.webp` copy next to each `.jpg`. Pages offer WebP first (about half the size) and fall back to JPG for older browsers.

## How to…

### Add a new verse page

1. Copy an existing folder in `v/` (for example `v/john-3-16/`) and rename it, for example `v/romans-10-9/`.
2. In the new `index.html`, change the title, descriptions, canonical/share URLs, verse text and image names.
3. Add the photo in `assets/img/` as `<verse>-900.jpg` and `<verse>-1600.jpg`, plus `.webp` copies of both.
4. Add a 1200×630 share image as `assets/img/social/<verse>.jpg` and set it in the page's `og:image` and `twitter:image` tags.
5. Add the verse card to `verses/index.html`. Its position there sets the Previous/Next order.
6. Update the Previous/Next links on the new page and on the verse pages either side of it.
7. Update the structured data block in the new page's `<head>`: the verse reference, address, description and share image.
8. Add the page to `sitemap.xml`.
9. Add the page address to the `PRECACHE` list in `sw.js` and raise `VERSION` (for example `v1` → `v2`).

### Add a new video

1. Copy an existing folder in `video/` and rename it.
2. Change `data-id` (the YouTube video ID), `data-title`, the thumbnail URL and the "Watch on YouTube" link.
   In the structured data block, update the name, description, video ID (3 places), upload date and length (from the YouTube page).
3. Add it to `videos/index.html`, `sitemap.xml`, and the `PRECACHE` list in `sw.js` (raise `VERSION`).

### Add any new page

Every page needs these lines in its `<head>` (copy them from an existing page):
- the icon, manifest and theme-colour tags
- `<script src="/assets/js/analytics.js" defer></script>`
- `<script src="/assets/js/offline.js" defer></script>`

Every page's footer must include the analytics notice with the Privacy link and the "Built and maintained by From Gravel Hill Enterprises" line.

### Add gallery photos

1. Remove GPS/location data from the photo before adding it.
2. Add the full-size file to `Originals/`, `8.5x11/` and `5x7/`, plus a thumbnail in `thumbnails/` (same folder names).
3. Add a 1600px JPG copy to `assets/img/previews/<folder>/` (Printables previews go in `previews/Printables/`).
4. Copy an existing photo set in `originals.html` and change the file names, sizes and number.

## Inuktitut pages

Inuktitut pages are built from a translation spreadsheet with the Inuktitut translation kit (kept outside this repo).
When built, they live under:

- `/iu/` for Inuktitut syllabics
- `/iu-latn/` for Inuktitut Roman orthography (only if that column is translated)

English pages keep their current addresses, so QR codes and links keep working. The build adds an English | ᐃᓄᒃᑎᑐᑦ switcher
(styled by `.lang-switch` in `site.css`), language links (`hreflang`), sitemap entries and offline support for the Inuktitut pages.

If English text changes after the Inuktitut pages are built, regenerate the spreadsheet with the kit so the translator can see what changed.

## Test locally

From the repo folder (Windows):

```
py -m http.server 8000
```

Then open `http://localhost:8000`. Analytics and offline support stay off when testing locally.
