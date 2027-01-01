# Pictures for john0ogletree.github.io

Pictures and share cards for the john0ogletree.github.io sites. This repo holds the Pictures page at [john0ogletree.github.io/media](https://john0ogletree.github.io/media). Each picture is now in its own single-file repo under `john0ogletree.github.io/<repo>/<file>`. Icons live in the `icon` repo at [john0ogletree.github.io/icon](https://john0ogletree.github.io/icon).

## In plain words

This repo keeps the gallery page for the pictures of the john0ogletree.github.io family of sites. Each picture lives in a separate repo with one file at its root.
A **share card** is the picture that other sites show when a link is shared. An **install screenshot** is a picture of the page shown in the install prompt. The **install prompt** is the question a device shows when you choose to add a page to the home screen. **Tab icons** and **home-screen icons** are in the `icon` repo at `john0ogletree.github.io/icon`.

## Words used here

- **Web manifest:** a small setup file. It gives a site a name, colours, and icons, and lets a visitor add it to a phone home screen.
- **Service worker:** a small helper that saves copies of a site's files in the browser for offline use.
- **Style sheet:** a file that tells web pages how to look.
- **Helper script:** a small set of instructions that the browser runs.
- **Local storage (`localStorage`):** a small storage box inside the browser. It keeps data on this device only, not on a server.
- **Pixel (px):** a tiny dot on a screen or in a picture.

## What is here

This repo holds the gallery page and its support files: `index.html`, `manifest.webmanifest`, `sw.js`, `404.html`, and this README. The image files moved out of this repo.

Each picture is in its own single-file repo. The repo name joins the old folder name and the file name without its extension, except for the review covers, which use `review-<cover name>`, and the top-level pictures, which use the file name alone. The file keeps its original name at the repo root, and its address is `https://john0ogletree.github.io/<repo>/<file>`.

Examples:

- `jao-og` holds `og.png`, `jao-phones` holds `phones.png`, and `jao-screenshot-phone` holds `screenshot-phone.png`.
- `resume-print-a4` holds `print-a4.png`.
- `review-avengers-doomsday` holds `avengers-doomsday.jpg`, and `review-frasier` holds `frasier.jpg`.
- `og` holds `og.png`, `screenshot-phone` holds `screenshot-phone.png`, and `screenshot-wide` holds `screenshot-wide.png`.

The 47 single-image repos are: `2048-og`, `2048-screenshot-phone`, `2048-screenshot-wide`, `calc-og`, `calc-screenshot-phone`, `calc-screenshot-wide`, `check-og`, `check-screenshot-phone`, `check-screenshot-wide`, `jao-og`, `jao-phones`, `jao-phones-android`, `jao-screenshot-phone`, `jao-screenshot-wide`, `markdown-og`, `markdown-screenshot-phone`, `markdown-screenshot-wide`, `midnight-og`, `midnight-screenshot-phone`, `midnight-screenshot-wide`, `minesweeper-og`, `minesweeper-screenshot-phone`, `minesweeper-screenshot-wide`, `snake-og`, `snake-screenshot-phone`, `snake-screenshot-wide`, `og`, `privacy-og`, `privacy-screenshot-phone`, `privacy-screenshot-wide`, `resume-og`, `resume-phones`, `resume-phones-android`, `resume-print-a4`, `resume-print-head`, `resume-screenshot-phone`, `resume-screenshot-wide`, `review-avengers-doomsday`, `review-frasier`, `review-og`, `screenshot-phone`, `screenshot-wide`, `storyline-og`, `storyline-screenshot-phone`, `storyline-screenshot-wide`, `tip-og`, and `video-og`.

The tab icons, home-screen icons, and link card icons that used to be here moved to `john0ogletree.github.io/icon`. The site pages now load icons from `john0ogletree.github.io/icon`, and share cards, install screenshots, and other pictures from their single-image repos under `john0ogletree.github.io`.

## Screenshots and share cards

The john0ogletree.github.io/Link-in-bio phone pictures show its full-width single-column link page: the profile header, work-in-progress note, Resume button, contact bar, filter buttons with the Pictures chip, and stacked link cards.
The Link-in-bio, Calculator, Midnight and Storyline install screenshots show the full-width pages after the column caps came off on December 31, 2026.
The Origin Checker and Privacy Policy install screenshots were redrawn from the live full-width pages on December 31, 2026.
The Minesweeper install screenshots show a Beginner board in play: a flagged cell, the timer, the mine counter, the level buttons, and the game line.
The Snake install screenshots show the game in play: a snake of 6 cells, a score of 3, the Normal best score of 12, the red food, the Slow, Normal, and Fast speed buttons with Normal picked, and the direction buttons.
The 2048 install screenshots show the tile puzzle in play: a board with joined tiles, the score and best score, the **New game** button, and the direction buttons.
The Markdown Preview install screenshots show the tool in use: a typed draft with a heading and a list on the left, and the formatted preview with bold text, a link, and italic text on the right. On the phone the preview sits below the text box.
The Storyline install screenshots show its text update tool: the Words editor beside the Story 9:16 preview with the 4:5 safe zone and the starter cards. They also show the Send a tip card above the deadline banner.
The share cards are plain files that do not change. There is no tool to rebuild them.

Each site has its own web manifest in its own repo. The install screenshots live in the single-image repos, and the home-screen icons live in the `icon` repo.
The media page has its own web manifest and a small service worker (`manifest.webmanifest` and `sw.js`), so it can be added to a home screen and opens with no network, pictures included.

The media home page shows the john0ogletree.github.io/Link-in-bio and john0ogletree.github.io/resume screenshots, the review covers, the Minesweeper screenshots, the Snake screenshots, the 2048 screenshots, the Markdown Preview screenshots, then every share card.
It loads the style sheets `kernel.css` and `media.css` from `john0ogletree.github.io/css` and the shared helper script `site.js?v=1` from `john0ogletree.github.io/js`.
It also loads the shared search box script `search.embed.js` from `john0ogletree.github.io/search`; the search box filters the picture cards as you type.
Its footer has an About this site note, an Updated January 1, 2027 date, a **Share this page** button, links to `john0ogletree.github.io/Link-in-bio`, Updates, and the privacy policy, and the **Auto / Light / Dark** theme buttons.
The theme choice is saved in this browser only, in local storage under `jao-theme`, and is never sent anywhere.

`404.html` is the shared not-found page. The service worker keeps the page, the pictures from the single-image repos, the shared style sheets, and `site.js` for offline use in the saved copy `media-page-v55`.
The page fills the screen at every width. The rows of screenshots and share cards show two pictures across at every width. The row of review covers shows two pictures across at every width. Text and spacing scale from a watch to a wide TV.

## File names and sizes

Each single-image repo holds one picture named by use:

- `og.png` — the share card at 1200 × 630.
- `screenshot-phone.png`, `screenshot-wide.png` — install screenshots.
- `phones.png`, `phones-android.png` — phone strips for the john0ogletree.github.io/Link-in-bio and john0ogletree.github.io/resume pages.
- `print-a4.png`, `print-head.png` — print views for the resume page.
- `avengers-doomsday.jpg`, `frasier.jpg` — review cover art at 1200 × 675, in the `review-avengers-doomsday` and `review-frasier` repos.

Exceptions: the top-level pictures use the same names in repos named after the file without its extension. `video-og` has the share card only. `tip-og` holds its share card as `og-v2.png`, so the card without Chime has a new address and old copies stop showing. The review covers keep their own names in `review-avengers-doomsday` and `review-frasier`.

The sites have no build step and no ready-made code packages.
