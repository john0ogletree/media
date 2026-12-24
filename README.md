# Pictures

Pictures for [jao.life](https://jao.life), [resume.jao.life](https://resume.jao.life), [calc.jao.life](https://calc.jao.life), [check.jao.life](https://check.jao.life), [midnight.jao.life](https://midnight.jao.life), [storyline.jao.life](https://storyline.jao.life), [video.jao.life](https://video.jao.life), [review.jao.life](https://review.jao.life), [privacy.jao.life](https://privacy.jao.life) and [tip.jao.life](https://tip.jao.life), served at [media.jao.life](https://media.jao.life).

- `favicon.svg`, `favicon.ico` — the favicons for media.jao.life.
- `og.png` — the share card for media.jao.life.
- `icon-192.png`, `icon-512.png` and `apple-touch-icon.png` — the app icons for media.jao.life.
- `screenshot-phone.png` and `screenshot-wide.png` — the install screenshots for media.jao.life.
- `jao/` — the link-in-bio page: two phone strips, its install screenshots, plus its share card, favicon and app icons.
- `resume/` — the resume: two phone strips, the two print shots, its install screenshots, plus its share card, favicon and app icons.
- `calc/` — the calculator: its install screenshots, plus its share card, favicon and app icons.
- `check/` — the Origin Checker: its install screenshots, plus its share card, favicon and app icons.
- `midnight/` — the daily countdown: its install screenshots, plus its share card, favicon and app icons.
- `storyline/` — the Storyline text update tool: its install screenshots, plus its share card, favicon and app icons.
- `video/` — the vanilla video player: its share card, favicon and app icons.
- `review/` — the review site: its share card, favicon, app icons and the `covers/` folder with cover art for reviews (`covers/avengers-doomsday.jpg` and `covers/frasier.jpg`).
- `privacy/` — the privacy policy: its install screenshots, plus its share card, favicon and app icons.
- `banner/` — the deadline notice strip: its favicon and app icons.
- `css/` — the shared stylesheet: its favicon and app icons.
- `tip/` — the tip dialog: its share card, favicon and app icons.
- `links/` — local SVG icons for the other link cards on jao.life: GoFundMe, Chuffed, GitHub, Bluesky, Facebook, Instagram, Threads, TikTok, X and Twitch.

In light mode, each favicon and app icon shows the black J mark on white. jao.life keeps the mark alone. For the other sites the J ring frames one bold picture: an ID badge for the resume, a calculator, a check mark, a moon and star, a shield with a keyhole, a dollar sign for the tip widget, a flag for the banner, curly braces for css, a picture frame for the media site, a laurel wreath around a sunny hill landscape for Storyline, a film strip with a play triangle for video and a gold star for reviews. Each site also has a small `favicon.ico` fallback for old browsers, bookmarks and crawlers; in this repo it is one 32 × 32 image made from the same art as `favicon.svg`. Each `favicon.svg` follows the light or dark setting: in dark mode the tile turns near-black (`#0a0a0a`) and the ring turns white, while the coloured picture in the Storyline icon keeps its colours. Chrome, Edge and Firefox switch the favicon with the device setting; Safari keeps the light version. The `favicon.ico` fallback and the app icons stay light in both modes. The `links/` icons use the same white tile, near-black dark tile and dark-mode switch as the favicons. GitHub, Facebook, Bluesky, Instagram, Threads, TikTok, X and Twitch show the J ring around their mark; GoFundMe and Chuffed keep their own pictures.

Every screenshot shows the live page. The jao.life pictures show its single-column link-in-bio page: the profile header, featured Resume button, search box and stacked link cards. The Storyline install screenshots show its text update tool with a sample update in the Night theme, a DAY 1 small label, matching highlight words in the accent colour, and the Instagram and TikTok icons before the footer handle, with the Send a tip card above the deadline banner at the bottom: on a phone, the starter cards, the Story 9:16 preview switch and the preview with the phone context and the 4:5 safe zone; on a desktop screen, the branded header, the studio bar, the starter cards and the editor beside the preview. The share cards, favicons and app icons are static files, and there is no tool to rebuild them. Each site has its own web manifest in its own repo; the app icons and install screenshots live here. The install screenshots show each page on a phone and on a desktop screen, for the install prompt. The media page has its own manifest and a small service worker (`manifest.webmanifest` and `sw.js`), so it can be added to a home screen and opens with no network, pictures included.

The index shows the jao.life and resume.jao.life screenshots, the review covers, then every share card (including the tip.jao.life and review.jao.life cards), favicon, Video's share card and favicon, and every link card icon. The page loads the shared stylesheet `kernel.css` from css.jao.life and the shared helper script `site.js?v=1` from js.jao.life. Its footer has an About this site note, an Updated December 23, 2026 date, a Share this page button, links to `jao.life`, the Updates page at `updates.jao.life` and the privacy policy at `privacy.jao.life`, and the Auto, Light and Dark theme buttons. The theme choice is saved in this browser only (`jao-theme` in local storage) and is never sent anywhere. `404.html` is the shared not-found page, and the service worker keeps the page, the pictures, the shared stylesheet and `site.js` for offline use in the cache `media-page-v35`. The page fills the screen at every width. The screenshot and share card grids show one column on phones and two columns from 700 px wide. The favicon row shows three columns, or one column at 340 px wide and below. The favicon row follows the light or dark setting of the device too. Text and spacing scale from a watch to a wide TV.

## Icon and card files

| Site | Tab icon | Small fallback | App icons | Share card |
| --- | --- | --- | --- | --- |
| media.jao.life | `favicon.svg` | `favicon.ico` | `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | `og.png` |
| jao.life | `jao/favicon.svg` | `jao/favicon.ico` | `jao/icon-192.png`, `jao/icon-512.png`, `jao/apple-touch-icon.png` | `jao/og.png` |
| resume.jao.life | `resume/favicon.svg` | `resume/favicon.ico` | `resume/icon-192.png`, `resume/icon-512.png`, `resume/apple-touch-icon.png` | `resume/og.png` |
| calc.jao.life | `calc/favicon.svg` | `calc/favicon.ico` | `calc/icon-192.png`, `calc/icon-512.png`, `calc/apple-touch-icon.png` | `calc/og.png` |
| check.jao.life | `check/favicon.svg` | `check/favicon.ico` | `check/icon-192.png`, `check/icon-512.png`, `check/apple-touch-icon.png` | `check/og.png` |
| midnight.jao.life | `midnight/favicon.svg` | `midnight/favicon.ico` | `midnight/icon-192.png`, `midnight/icon-512.png`, `midnight/apple-touch-icon.png` | `midnight/og.png` |
| storyline.jao.life | `storyline/favicon.svg` | `storyline/favicon.ico` | `storyline/icon-192.png`, `storyline/icon-512.png`, `storyline/apple-touch-icon.png` | `storyline/og.png` |
| video.jao.life | `video/favicon.svg` | `video/favicon.ico` | `video/icon-192.png`, `video/icon-512.png`, `video/apple-touch-icon.png` | `video/og.png` |
| review.jao.life | `review/favicon.svg` | `review/favicon.ico` | `review/icon-192.png`, `review/icon-512.png`, `review/apple-touch-icon.png` | `review/og.png` |
| privacy.jao.life | `privacy/favicon.svg` | `privacy/favicon.ico` | `privacy/icon-192.png`, `privacy/icon-512.png`, `privacy/apple-touch-icon.png` | `privacy/og.png` |
| tip.jao.life | `tip/favicon.svg` | `tip/favicon.ico` | `tip/icon-192.png`, `tip/icon-512.png`, `tip/apple-touch-icon.png` | `tip/og.png` |
| banner.jao.life | `banner/favicon.svg` | `banner/favicon.ico` | `banner/icon-192.png`, `banner/icon-512.png`, `banner/apple-touch-icon.png` | — |
| css.jao.life | `css/favicon.svg` | `css/favicon.ico` | `css/icon-192.png`, `css/icon-512.png`, `css/apple-touch-icon.png` | — |
| tip.jao.life | `tip/favicon.svg` | `tip/favicon.ico` | `tip/icon-192.png`, `tip/icon-512.png`, `tip/apple-touch-icon.png` | — |
| jao.life link cards | `links/gofundme.svg`, `links/chuffed.svg`, `links/github.svg`, `links/facebook.svg`, `links/bluesky.svg`, `links/instagram.svg`, `links/threads.svg`, `links/tiktok.svg`, `links/x.svg`, `links/twitch.svg` | — | — | — |

Each `favicon.ico` is one 32 × 32 image. The app icons are 192 × 192, 512 × 512 and 180 × 180. Each share card is 1200 × 630. Each review cover is 1200 × 675.

The `resume/` folder holds the pictures for the resume site.

The sites have no build step and no npm.
