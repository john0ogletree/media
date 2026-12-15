// Rebuilds the page pictures that the README shows, from the live page.
//
// Node 20 or later.
//   npm i playwright && npx playwright install chromium
//   node tools/make-shots.mjs --out jao
//   node tools/make-shots.mjs --frames frames --out jao
//   node tools/make-shots.mjs --frames frames --url https://resume.jao.life/ --out resume
//
// The bezels, shadows and labels stay as they are. Only the page inside each
// frame is new. With --frames it reads the frame pictures from a folder; else
// it reads them from media.jao.life. The two phone strips are drawn here.
// For resume.jao.life the script also writes footer-light.png and
// footer-dark.png: the live page scrolled to its footer, inside the laptop frame.

import { chromium } from 'playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const MEDIA = 'https://media.jao.life/jao';

// name, page size in CSS px, pixel ratio, canvas in px, page area in px, corner radius
const SHOTS = [
  { name: 'watch',        w: 200,  h: 200,  dpr: 2,   canvas: [552, 552],   page: [76, 76, 400, 400],     radius: 40 },
  { name: 'phone',        w: 390,  h: 844,  dpr: 2,   canvas: [932, 1840],  page: [76, 76, 780, 1688],    radius: 40 },
  { name: 'tablet',       w: 820,  h: 1180, dpr: 1.5, canvas: [1356, 1896], page: [63, 63, 1230, 1770],   radius: 8  },
  { name: 'laptop',       w: 1280, h: 800,  dpr: 1,   canvas: [1354, 874],  page: [37, 37, 1280, 800],    radius: 0  },
  { name: 'tv',           w: 1920, h: 1080, dpr: 1,   canvas: [1988, 1148], page: [34, 34, 1920, 1080],   radius: 0  },
];

const LAPTOP = SHOTS.find((shot) => shot.name === 'laptop');
const FOOTER_SHOT = { ...LAPTOP, name: 'footer', frame: 'laptop', footer: true };

// canvas in px, scale from CSS px to canvas px, gap in CSS px, title, phone list
const STRIPS = [
  {
    name: 'phones', canvas: [2448, 1094], scale: 0.4, gap: 20,
    title: 'jao.life on six phone sizes',
    items: [['iPhone 4', 320, 480], ['iPhone SE', 375, 667], ['iPhone 15', 393, 852],
            ['iPhone 15 Pro Max', 430, 932], ['Galaxy Z Flip', 415, 1015], ['Surface Duo', 540, 720]],
  },
  {
    name: 'phones-android', canvas: [2120, 1384], scale: 0.5, gap: 45,
    title: 'jao.life on four Android sizes',
    items: [['Galaxy S23', 360, 780], ['Pixel 8', 412, 915], ['Pixel 8 Pro', 448, 998], ['OnePlus 11', 412, 919]],
  },
];

const HIDE_SCROLLBAR = 'html{scrollbar-width:none!important}html::-webkit-scrollbar{width:0!important;height:0!important}';

// Width and height are at byte 16 and 20 of every PNG.
const pngSize = (buf) => [buf.readUInt32BE(16), buf.readUInt32BE(20)];

async function capture(browser, url, shot, scheme) {
  const ctx = await browser.newContext({
    viewport: { width: shot.w, height: shot.h },
    deviceScaleFactor: shot.dpr,
    colorScheme: scheme,
    serviceWorkers: 'block',
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: HIDE_SCROLLBAR });
  await page.waitForSelector('.dock', { timeout: 20000 });
  await page.waitForFunction(() => getComputedStyle(document.documentElement).getPropertyValue('--end-space').trim().length > 0, null, { timeout: 10000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  if (shot.footer) {
    await page.waitForSelector('[data-site-footer-links] a', { state: 'visible', timeout: 20000 });
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(600);
  }
  await page.waitForTimeout(400);
  const png = await page.screenshot();
  await ctx.close();
  return png;
}

async function loadFrame(name, frames) {
  if (frames) return readFile(path.join(frames, `${name}.png`));
  const res = await fetch(`${MEDIA}/${name}.png?cb=${Date.now()}`, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`cannot read the frame ${name}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

// Puts the page inside the frame picture. One page is reused for every picture.
async function compose(page, frame, shot, shotInfo, log) {
  const [cw, ch] = shotInfo.canvas;
  const [x, y, w, h] = shotInfo.page;
  const [fw, fh] = pngSize(frame);
  if (fw !== cw || fh !== ch) log(`WARNING ${shotInfo.name}: frame picture is ${fw} by ${fh}, not ${cw} by ${ch}`);
  await page.setViewportSize({ width: cw, height: ch });
  await page.setContent(`<!doctype html><style>html,body{margin:0;overflow:hidden}img{display:block}</style>
    <div style="position:relative;width:${cw}px;height:${ch}px">
      <img src="data:image/png;base64,${frame.toString('base64')}" width="${cw}" height="${ch}">
      <div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${shotInfo.radius}px;overflow:hidden">
        <img src="data:image/png;base64,${shot.toString('base64')}" style="width:${w}px;height:${h}px">
      </div>
    </div>`, { waitUntil: 'load' });
  return page.screenshot();
}

function stripHtml(strip, url) {
  const s = strip.scale;
  const figures = strip.items.map(([model, w, h]) => `
    <figure>
      <div class="phone" style="width:${w * s}px;height:${h * s}px">
        <iframe src="${url}" width="${w}" height="${h}" style="transform:scale(${s})"></iframe>
      </div>
      <figcaption><b>${model}</b><span>${w} &times; ${h}</span></figcaption>
    </figure>`).join('');
  return `<!doctype html><meta charset="utf-8"><style>
    *{box-sizing:border-box}
    html{scrollbar-width:none}html::-webkit-scrollbar{width:0;height:0}
    html,body{margin:0;height:100%;overflow:hidden;background:#f2f2f4;color:#16161a;
      font-family:"DejaVu Sans Mono","Liberation Mono",monospace;-webkit-font-smoothing:antialiased}
    h1{font-size:17px;font-weight:700;margin:26px 0 0 30px}
    .row{display:flex;align-items:flex-start;gap:${strip.gap}px;padding:0 30px;margin-top:26px}
    figure{margin:0}
    .phone{box-sizing:content-box;overflow:hidden;border:4px solid #141416;border-radius:10px;
      background:#fbfbfa;box-shadow:0 5px 14px rgba(0,0,0,.22)}
    iframe{display:block;border:0;transform-origin:top left;background:#fbfbfa}
    figcaption{margin-top:14px;font-size:13px;line-height:1.55}
    figcaption b{display:block;font-size:14px}
    figcaption span{color:#55555f}
  </style><h1>${strip.title}</h1><div class="row">${figures}</div>`;
}

async function buildStrip(browser, strip, url) {
  const [cw, ch] = strip.canvas;
  const ctx = await browser.newContext({
    viewport: { width: cw / 2, height: ch / 2 },
    deviceScaleFactor: 2,
    colorScheme: 'light',
    serviceWorkers: 'block',
  });
  const page = await ctx.newPage();
  await page.setContent(stripHtml(strip, url), { waitUntil: 'domcontentloaded' });
  for (const frame of page.frames().filter((f) => f !== page.mainFrame())) {
    await frame.waitForSelector('.dock', { timeout: 30000 });
    // A frame can go away while it loads; that is not worth a failed run.
    await frame.addStyleTag({ content: HIDE_SCROLLBAR }).catch(() => {});
    await frame.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  }
  await page.waitForTimeout(600);
  const png = await page.screenshot();
  await ctx.close();
  return png;
}

export async function makeShots({ browser, url = 'https://jao.life/', out = 'jao', frames = '', log = console.log } = {}) {
  const fresh = new URL(url);
  fresh.searchParams.set('cb', String(Date.now()));
  const page_url = fresh.toString();
  await mkdir(out, { recursive: true });
  const written = [];

  const sheet = await browser.newContext({ viewport: { width: 100, height: 100 }, deviceScaleFactor: 1 });
  const sheetPage = await sheet.newPage();
  const shots = new URL(url).hostname === 'resume.jao.life' ? [...SHOTS, FOOTER_SHOT] : SHOTS;
  try {
    for (const shot of shots) {
      for (const scheme of ['light', 'dark']) {
        const name = `${shot.name}-${scheme}`;
        const [cw, ch] = shot.canvas;
        const [, , pw, ph] = shot.page;
        const frame = await loadFrame(`${shot.frame ?? shot.name}-${scheme}`, frames);
        const pageShot = await capture(browser, page_url, shot, scheme);
        const [sw, sh] = pngSize(pageShot);
        if (sw !== pw || sh !== ph) log(`WARNING ${name}: page picture is ${sw} by ${sh}, not ${pw} by ${ph}`);
        const png = await compose(sheetPage, frame, pageShot, { ...shot, name }, log);
        if (pngSize(png)[0] !== cw || pngSize(png)[1] !== ch) log(`WARNING ${name}: picture is not ${cw} by ${ch}`);
        const file = path.join(out, `${name}.png`);
        await writeFile(file, png);
        written.push(file);
        log(`wrote ${file}`);
      }
    }
  } finally {
    await sheet.close();
  }

  for (const strip of STRIPS) {
    const png = await buildStrip(browser, strip, page_url);
    const [cw, ch] = strip.canvas;
    if (pngSize(png)[0] !== cw || pngSize(png)[1] !== ch) log(`WARNING ${strip.name}: picture is not ${cw} by ${ch}`);
    const file = path.join(out, `${strip.name}.png`);
    await writeFile(file, png);
    written.push(file);
    log(`wrote ${file}`);
  }

  log(`${written.length} pictures written to ${out}.`);
  return written;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const arg = (flag, fallback) => {
    const i = process.argv.indexOf(flag);
    return i > -1 ? process.argv[i + 1] : fallback;
  };
  const browser = await chromium.launch();
  try {
    await makeShots({ browser, url: arg('--url', 'https://jao.life/'), out: arg('--out', 'jao'), frames: arg('--frames', '') });
  } finally {
    await browser.close();
  }
}
