# Pictures

Pictures for [jao.life](https://jao.life), [resume.jao.life](https://resume.jao.life), [calc.jao.life](https://calc.jao.life), [check.jao.life](https://check.jao.life) and [privacy.jao.life](https://privacy.jao.life), served at [media.jao.life](https://media.jao.life).

- `favicon.svg` — the favicon for media.jao.life.
- `og.png` — the share card for media.jao.life.
- `jao/` — the link page: two phone strips, plus its share card and favicon.
- `resume/` — the resume: two phone strips, the two print shots and its share card.
- `calc/` — the calculator: its share card.
- `check/` — the Origin Checker: its share card.
- `privacy/` — the privacy policy: its share card.
- `tip/` — the tip dialog: its favicon.

Every screenshot shows the live page. The share cards and favicons are static files, and there is no tool to rebuild them.

The index shows the jao.life and resume.jao.life screenshots, then every share card and favicon. The screenshot and share card grids show one column on phones and two columns from 700 px wide. The favicon row shows three columns, or one column at 340 px wide and below. Text and spacing scale from a watch to a wide TV.

The `resume-site/` folder is a git submodule for the resume site. The `resume/` folder holds its pictures. A workflow in the resume repo moves the `resume-site/` pointer when the resume repo changes. The workflow here in `.github/workflows/update-peer-submodules.yml` moves this repo's pointer in the resume repo when this repo changes.

The sites have no build step and no npm.
