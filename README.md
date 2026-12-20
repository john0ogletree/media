# Pictures

Pictures for [jao.life](https://jao.life), [resume.jao.life](https://resume.jao.life), [calc.jao.life](https://calc.jao.life), [check.jao.life](https://check.jao.life), [midnight.jao.life](https://midnight.jao.life), [frame.jao.life](https://frame.jao.life), [video.jao.life](https://video.jao.life) and [privacy.jao.life](https://privacy.jao.life), served at [media.jao.life](https://media.jao.life).

- `favicon.svg`, `favicon.ico` — the favicons for media.jao.life.
- `og.png` — the share card for media.jao.life.
- `icon-192.png`, `icon-512.png` and `apple-touch-icon.png` — the app icons for media.jao.life.
- `screenshot-phone.png` and `screenshot-wide.png` — the install screenshots for media.jao.life.
- `jao/` — the link-in-bio page: two phone strips, its install screenshots, plus its share card, favicon and app icons.
- `resume/` — the resume: two phone strips, the two print shots, its install screenshots, plus its share card, favicon and app icons.
- `calc/` — the calculator: its install screenshots, plus its share card, favicon and app icons.
- `check/` — the Origin Checker: its install screenshots, plus its share card, favicon and app icons.
- `midnight/` — the daily countdown: its install screenshots, plus its share card, favicon and app icons.
- `frame/` — the Frame text update tool: its install screenshots, plus its share card, favicon and app icons.
- `video/` — the vanilla video player: its share card, favicon and app icons.
- `privacy/` — the privacy policy: its install screenshots, plus its share card, favicon and app icons.
- `banner/` — the deadline notice strip: its favicon and app icons.
- `css/` — the shared stylesheet: its favicon and app icons.
- `tip/` — the tip dialog: its favicon and app icons.
- `links/` — local SVG icons for the other link cards on jao.life: GoFundMe, Chuffed, GitHub, Bluesky, Facebook, Instagram, Threads, TikTok, X and Twitch.

In light mode, each favicon and app icon shows the black J mark on white. jao.life keeps the mark alone. For the other sites the J ring frames one bold picture: an ID badge for the resume, a calculator, a check mark, a moon and star, a shield with a keyhole, a dollar sign for the tip widget, a flag for the banner, curly braces for css, a picture frame for the media site, a laurel wreath around a sunny hill landscape for Frame and a film strip with a play triangle for video. Each site also has a small `favicon.ico` fallback for old browsers, bookmarks and crawlers. Each `favicon.svg` follows the light or dark setting: in dark mode the tile turns near-black (`#0a0a0a`) and the ring turns white, while the coloured picture in the Frame icon keeps its colours. Chrome, Edge and Firefox switch the favicon with the device setting; Safari keeps the light version. The `favicon.ico` fallback and the app icons stay light in both modes. The `links/` icons use the same white tile, near-black dark tile and dark-mode switch as the favicons.

Every screenshot shows the live page. The jao.life pictures show its single-column link-in-bio page: the profile header, featured Resume button, search box and stacked link cards. The Frame install screenshots show its text update tool with a sample update in the Night theme and the Instagram and TikTok icons before the footer handle, with the Send a tip card above the deadline banner at the bottom: on a phone, the 4:5 safe zone preview above the editor; on a desktop screen, the editor beside the preview, with all 12 platform icon buttons in two rows and the Different username for an icon box. The share cards, favicons and app icons are static files, and there is no tool to rebuild them. Each site has its own web manifest in its own repo; the app icons and install screenshots live here. The install screenshots show each page on a phone and on a desktop screen, for the install prompt. The media page has its own manifest and a small service worker (`manifest.webmanifest` and `sw.js`), so it can be added to a home screen and opens with no network, pictures included.

The index shows the jao.life and resume.jao.life screenshots, then every share card, favicon and link card icon. It ends with a footer link to the privacy policy at `privacy.jao.life`. The page fills the screen at every width. The screenshot and share card grids show one column on phones and two columns from 700 px wide. The favicon row shows three columns, or one column at 340 px wide and below. The favicon row follows the light or dark setting of the device too. Text and spacing scale from a watch to a wide TV.

The `resume/` folder holds the pictures for the resume site.

The sites have no build step and no npm.
