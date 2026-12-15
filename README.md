# Pictures

Screenshots for [jao.life](https://jao.life) and [resume.jao.life](https://resume.jao.life), served at [media.jao.life](https://media.jao.life).

- `jao/` — the link page: watch, phone, tablet, laptop and TV, each in light and dark, plus its share card and tab icon.
- `resume/` — the resume: the same ten, plus light and dark footer shots, the two print shots and its share card.

The footer shots show the bottom of the resume, with the privacy footer link.

Every picture shows the live page inside a frame I drew. The frames are not part of the sites.

## Rebuild the page pictures by hand

The pictures show the live page. Push the page change first, and wait until the site has it.

You need Node 20, Playwright and pngquant.

```sh
npm i playwright
npx playwright install chromium

# jao.life
node tools/make-shots.mjs --frames frames --out jao
pngquant --quality=70-90 --strip --ext .png jao/*.png

# resume.jao.life (also writes footer-light.png and footer-dark.png)
node tools/make-shots.mjs --frames frames --url https://resume.jao.life/ --out resume
pngquant --quality=70-90 --strip --ext .png resume/*.png

# Then add and commit the folder you rebuilt.
git add jao        # or: git add resume
git commit -m "Rebuild the page pictures"
git push
```

The resume command also writes `footer-light.png` and `footer-dark.png`. These two show the bottom of the page, scrolled to the privacy footer link, inside the laptop frame.

`frames/` holds the bezels and shadows. The script puts the new page inside them, so the frame pixels stay the same. Without `--frames`, it reads the frames from media.jao.life.

The sites have no build step and no npm. Only the picture script needs Playwright.
