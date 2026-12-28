# Pictures and icons for jao.life

Pictures, icons, and share cards for the jao.life sites, served at [media.jao.life](https://media.jao.life).

## In plain words

This repo keeps the pictures for the jao.life family of sites in one place.
A **tab icon** is the small picture in a browser tab. **Home-screen icons** are the pictures on a phone home screen. A **share card** is the picture that other sites show when a link is shared. An **install screenshot** is a picture of the page shown in the install prompt. The **install prompt** is the question a device shows when you choose to add a page to the home screen.

## Words used here

- **Web manifest:** a small setup file. It gives a site a name, colours, and icons, and lets a visitor add it to a phone home screen.
- **Service worker:** a small helper that saves copies of a site's files in the browser for offline use.
- **Style sheet:** a file that tells web pages how to look.
- **Helper script:** a small set of instructions that the browser runs.
- **SVG:** a vector picture file. It stays sharp when it is made larger.
- **PNG:** a common picture file type.
- **Handle:** the username a person uses on a social app.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.
- **Pixel (px):** a tiny dot on a screen or in a picture.

## What is here

The files in the main folder are for media.jao.life itself:

- `favicon.svg`, `favicon.ico` — the tab icon and its small fallback.
- `og.png` — the share card.
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — the home-screen icons (the last one is for iPhone and iPad).
- `screenshot-phone.png`, `screenshot-wide.png` — the install screenshots.

The folders hold pictures for the other sites:

- `jao/` — the link page: two phone strips (pictures of the page on several phones), install screenshots, share card, tab icon, and home-screen icons.
- `resume/` — the resume: two phone strips, two print shots, install screenshots, share card, tab icon, and home-screen icons.
- `calc/`, `check/`, `midnight/`, `storyline/`, `privacy/` — install screenshots, share card, tab icon, and home-screen icons.
- `video/` — share card, tab icon, and home-screen icons.
- `review/` — share card, tab icon, home-screen icons, and the `covers/` folder with cover art for reviews (`covers/avengers-doomsday.jpg` and `covers/frasier.jpg`).
- `banner/`, `css/` — tab icon and home-screen icons.
- `tip/` — share card, tab icon, and home-screen icons.
- `links/` — local SVG icons for the other link cards on jao.life: GoFundMe, Chuffed, GitHub, Bluesky, Facebook, Instagram, Threads, TikTok, X, and Twitch.

## The icon style

In light mode, each tab icon and home-screen icon shows the black **J** mark on white.
jao.life keeps the mark alone. For the other sites, the J ring frames one bold picture:
an ID badge for the resume, a calculator, a check mark, a moon and star, a shield with a keyhole, a dollar sign for the tip widget, a flag for the banner, curly braces for css, a picture frame for the media site, a laurel wreath around a sunny hill landscape for Storyline, a film strip with a play triangle for video, and a gold star for reviews.

Each site also has a small `favicon.ico` fallback for old browsers, bookmarks, and crawlers. In this repo it is one 32 × 32 image made from the same art as `favicon.svg`.
Each `favicon.svg` follows the light or dark setting of the device. In dark mode the tile turns near-black (`#0a0a0a`) and the ring turns white. The coloured picture in the Storyline icon keeps its colours.
Chrome, Edge, and Firefox switch the tab icon with the device setting. Safari keeps the light version. The `favicon.ico` fallback and the home-screen icons stay light in both modes.

The `links/` icons use the same white tile, near-black dark tile, and dark-mode switch as the tab icons.
GitHub, Facebook, Bluesky, Instagram, Threads, TikTok, X, and Twitch show the J ring around their mark. GoFundMe and Chuffed keep their own pictures.

## Screenshots and share cards

The jao.life phone pictures show an earlier view of its single-column link page: the profile header, Resume button, search box, and stacked link cards. They do not show the current filter buttons and contact bar.
The Storyline install screenshots show its text update tool with a sample update in the Night theme, a `DAY 1` small label, matching highlight words in the accent colour, and the Instagram and TikTok icons before the footer username (handle). They also show the Send a tip card above the deadline banner.
The share cards, tab icons, and home-screen icons are plain files that do not change. There is no tool to rebuild them.

Each site has its own web manifest in its own repo. The home-screen icons and install screenshots live here.
The media page has its own web manifest and a small service worker (`manifest.webmanifest` and `sw.js`), so it can be added to a home screen and opens with no network, pictures included.

The media home page shows the jao.life and resume screenshots, the review covers, then every share card, every tab icon, and every link card icon.
It loads the shared style sheet from `css.jao.life` and the shared helper script `site.js?v=1` from `js.jao.life`.
Its footer has an About this site note, an Updated December 23, 2026 date, a **Share this page** button, links to `jao.life`, Updates, and the privacy policy, and the **Auto / Light / Dark** theme buttons.
The theme choice is saved in this browser only, in local storage under `jao-theme`, and is never sent anywhere.

`404.html` is the shared not-found page. The service worker keeps the page, the pictures, the shared style sheet, and `site.js` for offline use in the saved copy `media-page-v36`.
The page fills the screen at every width. The rows of screenshots and share cards show two pictures across at every width. The row of tab icons shows three pictures across at every width and follows the light or dark setting of the device. Text and spacing scale from a watch to a wide TV.

## File names and sizes

Each site folder follows the same pattern:

- `favicon.svg` — the tab icon.
- `favicon.ico` — one 32 × 32 fallback image.
- `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — home-screen icons at 192 × 192, 512 × 512, and 180 × 180.
- `og.png` — the share card at 1200 × 630.

Exceptions: the top-level media files use the same names without a folder. `banner/` and `css/` have no share card. `review/` also has cover images at 1200 × 675.

The `resume/` folder holds the pictures for the resume site.

The sites have no build step and no ready-made code packages.
