# Pictures

Screenshots for [jao.life](https://jao.life) and [resume.jao.life](https://resume.jao.life), served at [media.jao.life](https://media.jao.life).

- `jao/` — the link page: watch, phone, tablet, laptop and TV, each in light and dark, plus its share card and tab icon.
- `resume/` — the resume: the same ten, plus light and dark footer shots, the two print shots and its share card.

The footer shots show the bottom of the resume, with the privacy footer link.

Every picture shows the live page inside a frame I drew. The frames are not part of the sites.

## Rebuild the page pictures by hand

The pictures show the live page. Push the page change first, and wait until jao.life has it.

You need Node 20, Playwright and pngquant.

```sh
npm i playwright
npx playwright install chromium

node tools/make-shots.mjs --frames frames --out jao
pngquant --quality=70-90 --strip --ext .png jao/*.png

git add jao
git commit -m "Rebuild the page pictures"
git push
```

`frames/` holds the bezels and shadows. The script puts the new page inside them, so the frame pixels stay the same. Without `--frames`, it reads the frames from media.jao.life.

The sites have no build step and no npm. Only the picture script needs Playwright.
