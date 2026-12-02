# High Arctic Good News

High Arctic Good News is a simple, lightweight Gospel website based in Pond Inlet, Nunavut.


## Main pages

- `index.html` - lightweight start page
- `gospel/` - Gospel explanation
- `verses/` - verse index and source for automatic Previous/Next ordering
- `videos/` - video index
- `contact/` - contact information
- `v/<verse>/` - individual verse pages
- `video/<video>/` - individual privacy-enhanced YouTube pages
- `originals.html` - original image gallery
- `printables.html` - printable image gallery
- `privacy/` - privacy notice (Google Analytics)

Gallery pages open a 1600px preview from `assets/img/previews/`; the "Open" link gives the full-size file. Re-run a preview build when adding gallery images.

## Verse share cards

Each verse page uses its own 1200×630 share image from `assets/img/social/<verse>.jpg` (cropped from that page's photo). Make one for each new verse page and set it in the page's `og:image` and `twitter:image` tags.

Remove GPS/location data from new photos before adding them.

## Save as app (Android / iPhone)

`manifest.webmanifest` plus the icons in `assets/icons/` let visitors install the site:
Android Chrome menu ⋮ → "Install app" / "Add to Home screen"; iPhone Safari Share → "Add to Home Screen".
Visits from the installed app show in Analytics with `?source=app`.

## Videos

Video pages show a YouTube thumbnail and load the player only when Play is tapped (`assets/js/video.js`).
For a new video, copy an existing `video/*/index.html` and change `data-id`, `data-title` and the thumbnail URL.

## Photos

Hero photos have `.webp` copies next to each `.jpg`; pages offer WebP first and fall back to JPG.

## Analytics

Google Analytics 4 is loaded by `assets/js/analytics.js` (Measurement ID set there). It only runs on higharcticgoodnews.ca, not when testing locally. New pages must include:

```html
<script src="/assets/js/analytics.js" defer></script>
```

Built and maintained by [From Gravel Hill Enterprises](https://fromgravelhill.ca/).

The primary menu is CSS-only. 
Desktop navigation is shown horizontally and mobile navigation uses a compact disclosure menu.
No menu JavaScript is required.

## Future language structure

Keep the existing root URLs as English to preserve QR codes and links. Add future translations under separate folders such as:

- `/iu/` for Inuktitut syllabics
- `/iu-latn/` for Inuktitut Roman orthography

## Test locally

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.
