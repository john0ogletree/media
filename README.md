# Pictures for john0ogletree.github.io

Pictures and share cards for the john0ogletree.github.io sites, served at [john0ogletree.github.io/media](https://john0ogletree.github.io/media). Icons live in the `icon` repo at [john0ogletree.github.io/icon](https://john0ogletree.github.io/icon).

## In plain words

This repo keeps the pictures for the john0ogletree.github.io family of sites in one place.
A **share card** is the picture that other sites show when a link is shared. An **install screenshot** is a picture of the page shown in the install prompt. The **install prompt** is the question a device shows when you choose to add a page to the home screen. **Tab icons** and **home-screen icons** are in the `icon` repo at `john0ogletree.github.io/icon`.

## Words used here

- **Web manifest:** a small setup file. It gives a site a name, colours, and icons, and lets a visitor add it to a phone home screen.
- **Service worker:** a small helper that saves copies of a site's files in the browser for offline use.
- **Style sheet:** a file that tells web pages how to look.
- **Helper script:** a small set of instructions that the browser runs.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.
- **Pixel (px):** a tiny dot on a screen or in a picture.

## What is here

The files in the main folder are for john0ogletree.github.io/media itself:

- `og.png` — the share card.
- `screenshot-phone.png`, `screenshot-wide.png` — the install screenshots.

The folders hold pictures for the other sites:

- `jao/` — the link page: two phone strips (pictures of the page on several phones), install screenshots, and share card.
- `resume/` — the resume: two phone strips, two print shots, install screenshots, and share card.
- `calc/`, `check/`, `midnight/`, `storyline/`, `privacy/` — install screenshots and share card.
- `video/` — share card.
- `review/` — share card and the `covers/` folder with cover art for reviews (`covers/avengers-doomsday.jpg` and `covers/frasier.jpg`).
- `tip/` — share card.

The tab icons, home-screen icons, and link card icons that used to be here moved to `john0ogletree.github.io/icon`. The site pages now load icons from `john0ogletree.github.io/icon` and share cards and pictures from `john0ogletree.github.io/media`.

## Screenshots and share cards

The john0ogletree.github.io/Link-in-bio phone pictures show its single-column link page: the profile header, work-in-progress note, Resume button, contact bar, filter buttons, and stacked link cards.
The Storyline install screenshots show its text update tool with a sample update in the Night theme, a `DAY 1` small label, matching highlight words in the accent colour, and the Instagram and TikTok icons before the footer username (handle). They also show the Send a tip card above the deadline banner.
The share cards are plain files that do not change. There is no tool to rebuild them.

Each site has its own web manifest in its own repo. The install screenshots live here, and the home-screen icons live in the `icon` repo.
The media page has its own web manifest and a small service worker (`manifest.webmanifest` and `sw.js`), so it can be added to a home screen and opens with no network, pictures included.

The media home page shows the john0ogletree.github.io/Link-in-bio and john0ogletree.github.io/resume screenshots, the review covers, then every share card.
It loads the style sheets `kernel.css` and `media.css` from `john0ogletree.github.io/css` and the shared helper script `site.js?v=1` from `john0ogletree.github.io/js`.
Its footer has an About this site note, an Updated December 23, 2026 date, a **Share this page** button, links to `john0ogletree.github.io/Link-in-bio`, Updates, and the privacy policy, and the **Auto / Light / Dark** theme buttons.
The theme choice is saved in this browser only, in local storage under `jao-theme`, and is never sent anywhere.

`404.html` is the shared not-found page. The service worker keeps the page, the pictures, the shared style sheets, and `site.js` for offline use in the saved copy `media-page-v43`.
The page fills the screen at every width. The rows of screenshots and share cards show two pictures across at every width. The row of review covers shows two pictures across at every width. Text and spacing scale from a watch to a wide TV.

## File names and sizes

Each site folder holds pictures named by use:

- `og.png` — the share card at 1200 × 630.
- `screenshot-phone.png`, `screenshot-wide.png` — install screenshots.
- `phones.png`, `phones-android.png` — phone strips for the john0ogletree.github.io/Link-in-bio and john0ogletree.github.io/resume pages.
- `print-a4.png`, `print-head.png` — print views for the resume page.
- `covers/*.jpg` — review cover art at 1200 × 675.

Exceptions: the top-level media files use the same names without a folder. `video/` has no install screenshots. `review/` has cover images at 1200 × 675 in its `covers/` folder.

The sites have no build step and no ready-made code packages.
