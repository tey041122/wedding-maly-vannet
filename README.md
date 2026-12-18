# Vannet & Maly — Khmer Wedding Invitation

A bilingual, responsive Cambodian wedding invitation made with plain HTML, CSS, and vanilla JavaScript. Open `index.html` directly in a modern browser; no build step, server, framework, or database is required.

The invitation includes a premium Angkor Wat cover, ambient hero movement, staggered scroll reveals, an animated two-day ceremony timeline, and a subtle scroll-progress line. Motion respects the device's reduced-motion preference.

## Cover photograph

`assets/images/angkor-wat-sunrise.jpg` is a real photograph of Angkor Wat and the surrounding moat at sunrise. Photograph by [Christophe95](https://commons.wikimedia.org/wiki/User:Christophe95), used from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Angkor_Wat_at_sunrise_1.jpg) under the Creative Commons Attribution-ShareAlike 4.0 license.

## Wedding details

The invitation images supplied with the project confirm Vannet and Maly, Monday, 28 December 2026, at 5:00 PM, at the bride's house. The original invitation, ceremony, and map cards are kept in `assets/images/information/`. The website uses a live OpenStreetMap overview centered on Phnom Penh; this is not the family's exact wedding pin.

The parents' names and a shareable Google Maps URL are not filled in because those details were not legible/available in the supplied materials. Add the confirmed information in `js/script.js` before sharing.

The printed ceremony card is included, but its schedule details are difficult to read in the supplied scan. Treat the timeline as editable sample content and confirm each time and ceremony with the family before sharing.

## Customize the invitation

Open `js/script.js` and edit the `WEDDING` object at the top:

- `brideName`, `groomName`
- `brideParents`, `groomParents` (leave blank to hide)
- `weddingDate` (ISO date/time; keep the `+07:00` Cambodia time-zone offset)
- `weddingTime`
- `venue`, `venueKm`, `address`, `addressKm`, `googleMapsUrl`
- `mapCenter` (`latitude` and `longitude`), `mapZoom`, and `mapIsApproximate`
- `schedule` (time, icon, English and Khmer titles/descriptions)
- `gallery` (image paths and English/Khmer accessible captions)
- `backgroundMusic`

The couple's names, date, time, venue, and address are populated from this one configuration object throughout the page. Khmer interface labels can be edited in `index.html` using `data-km` attributes; the English labels are in `data-en` attributes. Use fluent Khmer copy reviewed by a Khmer speaker when replacing the invitation wording.

## Theme colors

The palette is inspired by the supplied invitation card: forest and sage greens, soft ivory, and champagne gold. Adjust the CSS variables at the top of `css/style.css` (`--forest`, `--forest-deep`, `--sage`, `--gold`, `--gold-light`, `--ivory`, and `--paper`) to tune it.

## Replace photos and add music

- Replace `assets/images/couple.jpg` for the cover and hero photograph.
- Replace `assets/images/portraits/bride.jpg` and `groom.jpg` for the couple portraits.
- Put gallery photographs in `assets/images/gallery/`, then update the `gallery` array paths in `js/script.js`.
- Website photo copies have been resized to a 1600 px maximum long edge and optimized as JPEGs; the separate source photos are unchanged. Gallery images load lazily.
- Add a licensed MP3 file at `assets/music/wedding-music.mp3`, or update `backgroundMusic` to its relative path. Music begins only after the visitor opens the invitation, and playback is controlled by the music button. If the file is absent, the invitation still works and the button explains that a music file must be added.

## Test locally

Double-click `index.html` to open it in a current desktop or mobile browser. Check the invitation-opening button, Khmer/English toggle, countdown, mobile navigation, gallery lightbox (including arrow keys), and music control. The Location section embeds a live OpenStreetMap. Its default Phnom Penh view is an approximate city overview. Set `mapCenter` to the confirmed venue coordinates and `mapIsApproximate` to `false` to show a venue pin; set `googleMapsUrl` to a confirmed directions link to replace the general map link.

## Host free with GitHub Pages

1. Create a GitHub repository and upload the contents of `wedding-invitation/` (keep the `assets`, `css`, and `js` folders).
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save.
4. Wait for the Pages deployment and share the URL shown in the Pages settings.

Do not upload the separate original photo folder unless you want to keep it in the repository; the website already has its own copies in `assets/images/`.
