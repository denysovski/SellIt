#!/usr/bin/env node
// SellIt: one folder per brand, so the product, the look and the people are described once and used everywhere.
//   node tools/brand.mjs new noll                         makes brands/noll/ with LOOK.md and places for pictures
//   node tools/brand.mjs check noll                       what is still missing before the first picture
//   node tools/brand.mjs next noll packshots bottle       the next free name: brands/noll/packshots/bottle/bottle_v3
//   node tools/brand.mjs keep noll packshots bottle downloaded.png [--prompt prompt.txt]   stores a result as the next version, with its prompt
// Nothing is ever overwritten.
import { mkdirSync, existsSync, readdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), [cmd, name, kind, slug, file] = process.argv.slice(2), die = (m) => { console.error(m); process.exit(1); }, ok = /^[a-z0-9][a-z0-9-]*$/;
const KINDS = ['packshots', 'scenes', 'ads', 'campaign', 'motion', 'videos'], root = path.join('brands', name || ''), i = process.argv.indexOf('--prompt'), prompt = i > 0 ? process.argv[i + 1] : null;
if (!cmd || !name) die('Usage: brand.mjs new|check|next|keep <brand> …   (the first lines of this file explain it)'); if (!ok.test(name)) die('Brand names here: small letters, numbers and hyphens, like "noll" or "river-coffee".');
if (cmd === 'new') { if (existsSync(path.join(root, 'LOOK.md'))) die(`${root} is already there.`); for (const d of ['products', 'models', 'references', 'logo', ...KINDS]) mkdirSync(path.join(root, d), { recursive: true }); writeFileSync(path.join(root, 'LOOK.md'), readFileSync(path.join(HERE, '../templates/brand/LOOK.md'), 'utf8').replaceAll('{{brand}}', name)); console.log(`${root} is ready.\nNow: fill in LOOK.md, put 3 to 5 photos of each product into products/<product>/, and the logo into logo/.`); process.exit(0); }
if (!existsSync(root)) die(`There is no ${root}. Make it with: brand.mjs new ${name}`);
if (cmd === 'check') { const L = readFileSync(path.join(root, 'LOOK.md'), 'utf8'), gaps = [...L.matchAll(/^- \*\*(.+?)\*\*:?\s*(?:\[.*\])?\s*$/gm)].map((m) => m[1].replace(/:$/, '')), P = path.join(root, 'products'), todo = gaps.map((g) => `LOOK.md: "${g}" is empty`), prods = readdirSync(P, { withFileTypes: true }).filter((d) => d.isDirectory()); if (!prods.length) todo.push('products/: no product folder yet'); for (const p of prods) { const n = readdirSync(path.join(P, p.name)).filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f)).length; if (n < 3) todo.push(`products/${p.name}/: ${n} ${n === 1 ? 'photo' : 'photos'}, 3 to 5 from different sides are better`); } if (!readdirSync(path.join(root, 'logo')).length) todo.push('logo/: empty'); console.log(todo.length ? todo.map((t) => `- ${t}`).join('\n') : 'Everything is here.'); process.exit(todo.length ? 1 : 0); }
if (!KINDS.includes(kind)) die(`Which kind? ${KINDS.join(', ')}`); if (!ok.test(slug || '')) die('Give the picture a short name, like "bottle" or "jacket-tram".');
const dir = path.join(root, kind, slug), have = existsSync(dir) ? readdirSync(dir).map((f) => +(f.match(new RegExp(`^${slug}_v(\\d+)`)) || [])[1] || 0) : [], next = path.join(dir, `${slug}_v${Math.max(0, ...have) + 1}`);
if (cmd === 'next') { console.log(next); process.exit(0); }
if (cmd === 'keep') { if (!file || !existsSync(file)) die('Which file?'); mkdirSync(dir, { recursive: true }); copyFileSync(file, next + path.extname(file).toLowerCase()); if (prompt) copyFileSync(prompt, `${next}.txt`); console.log(`Kept as ${next}${path.extname(file).toLowerCase()}`); process.exit(0); }
die('Commands: new, check, next, keep');
