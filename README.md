# Pictures

Screenshots for [jao.life](https://jao.life) and [resume.jao.life](https://resume.jao.life), served at [media.jao.life](https://media.jao.life).

- `jao/` — the link page: watch, phone, tablet, laptop and TV, each in light and dark.
- `resume/` — the resume: the same ten, plus the two print shots.

Every picture shows the live page inside a frame I drew. The frames are not part of the sites.

There is no build step and no npm. To change a picture, replace the file with the same name.

## Add a picture

1. Put the file in `jao/` or `resume/`, named like the others: `<device>-<light|dark>.png`.
2. Add one line to the grid in `index.html`, under the right heading:

   ```html
   <a href="jao/watch-light.png"><img src="jao/watch-light.png" alt="watch light" loading="lazy"><span>watch light</span></a>
   ```

3. Push. The site rebuilds by itself in about a minute.

Then add the same file name to the README of the site it belongs to: `https://media.jao.life/jao/<name>.png` or `https://media.jao.life/resume/<name>.png`.
