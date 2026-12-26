#!/usr/bin/env node
// SellIt: turns a website (or one screenshot of it) into finished posts. Runs on your computer, costs nothing.
//   node tools/make-posts.mjs campaign.json            all posts, every size
//   node tools/make-posts.mjs campaign.json --only 2,5 --size feed
//   node tools/make-posts.mjs --capture https://site.com --out shots
// Needs: npm i playwright && npx playwright install chromium
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

const SIZES = { feed: [1080, 1350], square: [1080, 1080], story: [1080, 1920], link: [1200, 628] };
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
const die = (m) => { console.error(m); process.exit(1); };
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');

async function playwright() {
  try { return (await import('playwright')).chromium; } catch {}
  try { return createRequire(path.join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright').chromium; } catch {}
  die('Playwright is missing. Run: npm i playwright && npx playwright install chromium');
}

async function capture(browser, url, out) {
  await mkdir(out, { recursive: true });
  const shots = {};
  for (const [name, width, height, scale] of [['desktop', 1440, 900, 2], ['mobile', 390, 844, 3]]) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, isMobile: name === 'mobile', reducedMotion: 'reduce' });
    await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(1800);
    shots[name] = path.join(out, name + '.png');
    await page.screenshot({ path: shots[name] });
    await page.close();
  }
  return shots;
}

// One place decides sizes, so a post stays readable on a phone: nothing under 30 px on a 1080 px canvas.
const css = (b, w, h) => {
  const wide = w > h, story = h / w > 1.6, k = wide ? 0.62 : 1;
  const px = (n) => Math.round(n * k) + 'px';
  return `*{box-sizing:border-box;margin:0}
:root{--bg:${b.bg};--ink:${b.ink};--accent:${b.accent};--on:${b.onAccent || '#fff'};--soft:${b.soft || `color-mix(in srgb, ${b.ink} 66%, ${b.bg})`}}
body{width:${w}px;height:${h}px;overflow:hidden;position:relative;background:var(--bg);color:var(--ink);font-family:${b.font || 'Inter, system-ui, sans-serif'};-webkit-font-smoothing:antialiased}
.pad{position:absolute;left:${px(64)};right:${px(64)};top:${story ? '290px' : px(64)};bottom:${story ? '400px' : px(64)};display:flex;flex-direction:column}
h1{font-weight:${b.weight || 600};font-size:${px(112)};line-height:.96;letter-spacing:-.045em;text-wrap:balance}
p{font-size:${px(40)};line-height:1.32;color:var(--soft);letter-spacing:-.01em;text-wrap:pretty}
.logo{font-weight:650;font-size:${px(40)};letter-spacing:-.03em;color:inherit}
.cta{align-self:flex-start;background:var(--accent);color:var(--on);font-weight:600;font-size:${px(38)};padding:${px(24)} ${px(38)};border-radius:99px;letter-spacing:-.015em}
.shot{position:absolute;background-size:cover;background-position:top center;background-repeat:no-repeat}
.browser{border-radius:${px(26)};box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 16%,transparent),0 ${px(60)} ${px(120)} #0007}
.phone{border-radius:${px(74)};border:${px(14)} solid #0b0b0c;box-shadow:0 0 0 2px #55565a,0 ${px(60)} ${px(120)} #0008}`;
};

const T = {
  // The message first, the product sliding in from below
  browser: (p, m) => m.wide
    ? `<div class=pad style="width:47%;justify-content:space-between"><div class=logo>${m.logo}</div><h1 style="font-size:68px">${esc(p.headline)}</h1>${m.cta(p)}</div><div class="shot browser" style="left:52%;top:90px;width:900px;height:620px;${m.bg('desktop')}"></div>`
    : `<div class=pad><h1>${esc(p.headline)}</h1><p style="margin-top:30px;max-width:21em">${esc(p.sub)}</p>${m.story && p.cta ? `<div style="height:44px"></div>${m.cta(p)}` : ''}</div><div class="shot browser" style="left:64px;top:${m.y(m.story ? 0.51 : m.square ? 0.5 : 0.475)}px;width:1240px;height:775px;${m.bg('desktop')}"></div>`,
  // One phone, cropped by the edge, so the screen is big enough to read
  phone: (p, m) => m.wide
    ? `<div class=pad style="width:58%;justify-content:space-between"><div class=logo>${m.logo}</div><h1 style="font-size:72px">${esc(p.headline)}</h1>${m.cta(p)}</div><div class="shot phone" style="right:90px;top:60px;width:350px;height:760px;${m.bg('mobile')}"></div>`
    : `<div class=pad><h1 style="max-width:9em">${esc(p.headline)}</h1></div><div class="shot phone" style="right:64px;top:${m.y(m.story ? 0.4 : m.square ? 0.4 : 0.36)}px;width:560px;height:1212px;${m.bg('mobile')}"></div><div class=pad style="justify-content:flex-end;width:${m.square ? 330 : 340}px"><p>${esc(p.sub)}</p></div>`,
  // The desktop and the phone together: "it works on both"
  duo: (p, m) => m.wide ? T.browser(p, m)
    : `<div class="shot browser" style="left:-190px;top:${m.y(m.story ? 0.18 : 0.06)}px;width:1130px;height:706px;${m.bg('desktop')}"></div><div class="shot phone" style="right:64px;top:${m.y(m.story ? 0.27 : 0.16)}px;width:330px;height:714px;${m.bg('mobile')}"></div><div class=pad style="justify-content:flex-end"><h1 style="${m.square ? 'font-size:84px' : ''}">${esc(p.headline)}</h1></div>`,
  // The screen lying back in space, for a launch
  tilt: (p, m) => `<div class=a style="position:absolute;inset:0;perspective:2200px;perspective-origin:50% 0"><div class="shot browser" style="left:${m.wide ? 560 : 40}px;top:${m.wide ? 60 : m.y(m.story ? 0.38 : 0.36)}px;width:1440px;height:900px;transform:rotateX(38deg) rotateZ(-24deg) rotateY(4deg)${m.wide ? ' scale(.62)' : ''};transform-origin:${m.wide ? '0 0' : '30% 30%'};${m.bg('desktop')}"></div></div><div class=pad style="${m.wide ? 'width:52%;justify-content:space-between' : ''}">${m.wide ? `<div class=logo>${m.logo}</div>` : ''}<h1${m.wide ? ' style="font-size:72px"' : ''}>${esc(p.headline)}</h1>${m.wide ? m.cta(p) : ''}</div>`,
  // One detail, very large. "crop": [x, y, width] in the pixels of the page, 1440 wide
  detail: (p, m) => { const [x, y, cw] = p.crop || [0, 0, 720]; const W = m.wide ? 620 : m.w - 128, z = W / cw, H = m.wide ? m.h - 120 : m.y(m.square ? 0.5 : m.story ? 0.42 : 0.52);
    return `<div class="shot panel" style="${m.wide ? 'right:60px;top:60px' : `left:64px;top:${m.story ? 290 : 64}px`};width:${W}px;height:${H}px;border-radius:30px;box-shadow:0 0 0 1px color-mix(in srgb,var(--ink) 14%,transparent);background-size:${1440 * z}px auto;background-position:${-x * z}px ${-y * z}px;${m.img('desktop')}"></div><div class=pad style="${m.wide ? 'width:38%;justify-content:space-between' : 'justify-content:flex-end'}">${m.wide ? `<div class=logo>${m.logo}</div>` : ''}<h1 style="font-size:${m.wide ? 50 : m.square ? 80 : 98}px">${esc(p.headline)}</h1>${m.square || m.wide ? '' : `<p style="margin-top:26px">${esc(p.sub)}</p>`}</div>`; },
  // Only words. The breath between two pictures in the grid
  words: (p, m) => `<style>body{background:var(--accent);color:var(--on)}</style><div class=pad style="justify-content:center;align-items:center;text-align:center"><h1 style="font-size:${m.wide ? 62 : 84}px;font-weight:500;max-width:11em">${esc(p.headline)}</h1></div><div class=logo style="position:absolute;left:0;right:0;text-align:center;bottom:${m.story ? 420 : 64}px">${m.logo}</div>`,
  // A few true facts, set large, no icons
  facts: (p, m) => `<div class=pad style="justify-content:space-between"><h1 style="font-size:${m.wide ? 56 : 88}px;max-width:10em">${esc(p.headline)}</h1><div>${(p.facts || []).map((f) => `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:40px;padding:${m.wide ? 13 : m.square ? 22 : 32}px 0;border-top:2px solid color-mix(in srgb,var(--ink) 22%,transparent)"><b style="font-weight:600;font-size:${m.wide ? 38 : 58}px;letter-spacing:-.035em;white-space:nowrap">${esc(f[0])}</b><p style="text-align:right;${m.wide ? 'font-size:24px' : 'font-size:36px'}">${esc(f[1])}</p></div>`).join('')}</div></div>`,
  // The price and what is inside it
  offer: (p, m) => `<style>body{background:var(--ink);color:var(--bg)}p{color:color-mix(in srgb,var(--bg) 70%,var(--ink))}</style><div class=pad style="justify-content:space-between"><h1 style="font-size:${m.wide ? 54 : 88}px;max-width:10em">${esc(p.headline)}</h1><div><div style="font-weight:600;font-size:${m.wide ? 190 : 330}px;line-height:.8;letter-spacing:-.07em;color:var(--accent)">${esc(p.price)}</div><p style="margin-top:${m.wide ? 24 : 54}px">${esc(p.sub)}</p></div></div>`,
  // A picture (from Nano Banana or your own) with the words set by the browser, so they are always spelled right
  photo: (p, m) => `<div class=shot style="inset:0;background-position:${p.focus || 'center'};${m.img('photo', p.image)}"></div><div style="position:absolute;inset:0;background:linear-gradient(${p.at === 'top' ? '180deg' : '0deg'},#000b,#0000 58%)"></div><div class=pad style="justify-content:${p.at === 'top' ? 'flex-start' : 'flex-end'};color:#fff"><h1${m.wide ? ' style="font-size:72px"' : ''}>${esc(p.headline)}</h1>${p.sub ? `<p style="color:#ffffffd9;margin-top:24px">${esc(p.sub)}</p>` : ''}</div>`,
};

// Runs in the page: anything outside its box, cut off or too small to read on a phone
function check([w, h, story]) {
  const bad = [];
  for (const e of document.querySelectorAll('h1,p,.cta,.logo,b')) {
    const r = e.getBoundingClientRect(); if (!r.width || !e.innerText.trim()) continue;
    const range = document.createRange(); range.selectNodeContents(e); const t = range.getBoundingClientRect(), say = `"${e.innerText.slice(0, 30)}"`;
    if (t.left < 20 || t.right > w - 20 || t.top < 20 || t.bottom > h - 20) bad.push(say + ' runs off the picture');
    if (story && (t.top < 250 || t.bottom > h - 290)) bad.push(say + ' sits under the buttons of the app');
    if (parseFloat(getComputedStyle(e).fontSize) < (w > h ? 22 : 30)) bad.push(say + ' is too small for a phone');
    const top = document.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2);
    if (top && top.closest('.shot') && !e.closest('.shot')) bad.push(say + ' is covered by the picture');
    for (const s of document.querySelectorAll('.browser,.phone,.panel')) { const q = s.getBoundingClientRect(); if (t.left < q.right - 4 && t.right > q.left + 4 && t.top < q.bottom - 4 && t.bottom > q.top + 4 && !s.closest('[style*=perspective]')) bad.push(say + ' overlaps the screen'); }
  }
  return [...new Set(bad)];
}

const chromium = await playwright();
const browser = await chromium.launch();
try {
  if (args.includes('--capture')) {
    const s = await capture(browser, opt('capture'), opt('out', 'shots'));
    console.log('Saved', Object.values(s).join(', '));
  } else {
    const file = args.find((a, i) => a.endsWith('.json') && !(args[i - 1] || '').startsWith('--')) || die('Give me a campaign file: node tools/make-posts.mjs campaign.json');
    const c = JSON.parse(await readFile(file, 'utf8')), dir = path.dirname(path.resolve(file)), out = path.resolve(dir, opt('out', c.out || 'posts'));
    await mkdir(out, { recursive: true });
    const shots = { ...(c.url && !c.shots ? await capture(browser, c.url, path.join(dir, 'shots')) : {}) };
    for (const [k, v] of Object.entries(c.shots || {})) shots[k] = path.resolve(dir, v);
    const data = async (f) => `data:image/${/jpe?g$/i.test(f) ? 'jpeg' : /webp$/i.test(f) ? 'webp' : 'png'};base64,${(await readFile(f)).toString('base64')}`;
    const imgs = {}; for (const [k, f] of Object.entries(shots)) { if (!existsSync(f)) die('Missing picture: ' + f); imgs[k] = await data(f); }
    const only = opt('only')?.split(',').map(Number), sizes = (opt('size') || (c.sizes || Object.keys(SIZES)).join(',')).split(',');
    const fonts = (await Promise.all((c.brand.fontFiles || []).map(async (f) => `@font-face{font-family:'${f.family}';font-weight:${f.weight || '100 900'};${f.range ? `unicode-range:${f.range};` : ''}src:url(data:font/woff2;base64,${(await readFile(path.resolve(dir, f.file))).toString('base64')})}`))).join('');
    let wrong = 0; const feed = [];
    for (const [i, p] of c.posts.entries()) {
      if (only && !only.includes(i + 1)) continue;
      if (!T[p.template]) die(`Post ${i + 1}: no template "${p.template}". Use one of ${Object.keys(T).join(', ')}`);
      if (p.image) imgs['p' + i] = await data(path.resolve(dir, p.image));
      const brand = { ...c.brand, ...p.colours };
      for (const size of sizes) {
        const [w, h] = SIZES[size] || die('Unknown size ' + size), story = size === 'story';
        const m = { w, h, story, wide: w > h, square: w === h, logo: esc(c.brand.name), y: (f) => Math.round(h * f), cta: (q) => q.cta ? `<div class=cta>${esc(q.cta)}</div>` : '',
          img: (k) => { const u = k === 'photo' ? imgs['p' + i] : imgs[p.shot || k] || imgs[k] || imgs.desktop; return `background-image:url(${u})`; }, bg: (k) => m.img(k) };
        const page = await browser.newPage({ viewport: { width: w, height: h } });
        await page.setContent(`<!doctype html><meta charset=utf-8><style>${fonts}${css(brand, w, h)}</style>${T[p.template](p, m)}`);
        await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(80);
        const bad = await page.evaluate(check, [w, h, story]);
        const name = `${String(i + 1).padStart(2, '0')}-${p.name || p.template}-${size}.png`;
        await page.screenshot({ path: path.join(out, name) }); await page.close();
        if (size === 'feed') feed.push(path.join(out, name));
        wrong += bad.length; console.log((bad.length ? 'FIX  ' : 'ok   ') + name + (bad.length ? '\n     ' + bad.join('\n     ') : ''));
      }
    }
    if (feed.length > 2) { // how the profile will look: three columns, cropped to 3:4 like Instagram does
      const page = await browser.newPage({ viewport: { width: 1212, height: Math.ceil(feed.length / 3) * 538 } });
      await page.setContent(`<style>*{margin:0}body{display:grid;grid-template-columns:repeat(3,400px);gap:6px;background:#fff}img{width:400px;height:532px;object-fit:cover;display:block}</style>${(await Promise.all(feed.map(data))).map((u) => `<img src="${u}">`).join('')}`);
      await page.waitForTimeout(200); await page.screenshot({ path: path.join(out, 'grid.png') }); await page.close(); console.log('ok   grid.png');
    }
    await writeFile(path.join(out, 'captions.txt'), c.posts.map((p, i) => `${i + 1}. ${p.name || p.template}\n\n${p.caption || ''}\n\nAlt text: ${p.alt || 'MISSING'}\n${p.ai ? 'Label as AI-made: yes\n' : ''}`).join('\n---\n\n'));
    console.log(wrong ? `\n${wrong} thing(s) to fix before you show this to anyone.` : '\nAll texts fit, nothing is covered.');
    process.exitCode = wrong ? 1 : 0;
  }
} finally { await browser.close(); }
