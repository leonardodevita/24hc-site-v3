// Build the home into <outDir>, serve it, and screenshot one element (or the full page) at 1440px.
// Usage: node v3/shot.mjs <outDir> <cssSelector|full> <out.png> [--hover=<sel>] [--click=<sel>] [--path=/services] [--width=1440] [--height=900]   (selector 'viewport' = just the visible window)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { buildHome } from './build-home.mjs';

const [outDir, sel, png, ...flags] = process.argv.slice(2);
const flag = n => (flags.find(f => f.startsWith(`--${n}=`)) || '').split('=').slice(1).join('=');
const dir = await buildHome(path.resolve(outDir));
const TYPES = { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; else if (!path.extname(p)) p += '/index.html';
  const f = path.join(dir, p);
  if (!f.startsWith(dir) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0);
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: +flag('width') || 1440, height: +flag('height') || 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
pg.on('console', m => m.type() === 'error' && console.log('console error:', m.text()));
pg.on('requestfailed', r => console.log('request failed:', r.url()));
pg.on('response', r => r.status() >= 400 && console.log('HTTP', r.status(), r.url()));
await pg.goto(`http://localhost:${srv.address().port}${flag('path') || '/'}`, { waitUntil: 'networkidle' });
await pg.evaluate(() => document.fonts.ready);
// force lazy images to load
await pg.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; } await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))); });
if (sel !== 'viewport' && sel !== 'full') await pg.addStyleTag({ content: '.s02{position:relative!important}' }); // sticky off so the nav does not cover element shots
if (flag('click')) await pg.click(flag('click'));
if (flag('hover')) await pg.hover(flag('hover'));
await pg.waitForTimeout(400);
if (sel === 'full') await pg.screenshot({ path: png, fullPage: true });
else if (sel === 'viewport') await pg.screenshot({ path: png });
else { const el = pg.locator(sel).first(); const bb = await el.boundingBox(); console.log('box', JSON.stringify(bb)); await el.screenshot({ path: png }); }
await b.close(); srv.close();
console.log('saved', png);
