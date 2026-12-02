// Responsive check: node v3/overflow.mjs <outDir> <route[,route]> [widths=390,820]
// Prints document scroll width vs viewport, console errors, and the elements that stick out past the viewport's right edge.
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const { chromium } = createRequire(import.meta.url)('playwright');
const [root, routes, widths = '390,820'] = process.argv.slice(2);
const srv = http.createServer((q, r) => { let p = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html'); if (!fs.existsSync(p)) { r.statusCode = 404; return r.end(); } const t = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' }[path.extname(p)]; if (t) r.setHeader('content-type', t); r.end(fs.readFileSync(p)); }).listen(0);
const b = await chromium.launch();
for (const w of widths.split(',').map(Number)) {
  const pg = await b.newPage({ viewport: { width: w, height: 900 } }); let errs = []; pg.on('pageerror', e => errs.push(e.message));
  for (const rt of routes.split(',')) {
    errs = []; await pg.goto('http://localhost:' + srv.address().port + rt, { waitUntil: 'load' });
    const o = await pg.evaluate(() => {
      const vw = document.documentElement.clientWidth, out = [];
      for (const e of document.querySelectorAll('body *')) {
        const r = e.getBoundingClientRect(); if (!r.width || !r.height) continue;
        if (r.right > vw + 1 || r.left < -1) {
          let p = e.parentElement, clipped = false;
          while (p && p !== document.body) { const s = getComputedStyle(p); if (/hidden|clip|auto|scroll/.test(s.overflowX)) { clipped = true; break; } p = p.parentElement; }
          if (!clipped) out.push((e.className && e.className.baseVal === undefined ? '.' + String(e.className).split(' ')[0] : e.tagName) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
        }
      }
      return { sw: document.documentElement.scrollWidth, vw, h: document.documentElement.scrollHeight, out: [...new Set(out)].slice(0, 25) };
    });
    console.log(`${w}px ${rt}: scrollWidth ${o.sw} / ${o.vw}, height ${o.h}${errs.length ? ' ERRORS ' + errs.join('; ') : ''}`); if (o.out.length) console.log('   sticking out: ' + o.out.join(' | '));
  }
  await pg.close();
}
await b.close(); srv.close();
