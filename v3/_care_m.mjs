import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright');
const dir = process.argv[2];
const srv = http.createServer((q, r) => { let p = q.url.split('?')[0]; if (!path.extname(p)) p += '/index.html'; const f = path.join(dir, p); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': { html: 'text/html', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml' }[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1440, height: 900 } });
await pg.goto(`http://localhost:${srv.address().port}/care-request`, { waitUntil: 'networkidle' });
console.log(JSON.stringify(await pg.evaluate(() => { document.querySelectorAll('.care-step').forEach(s => s.hidden = s.dataset.step != 3); const h = s => [...document.querySelectorAll(s)].map(e => +e.getBoundingClientRect().height.toFixed(2)); return { groups: h('.care-group'), legend: h('.care-glabel'), chips: h('.care-group:first-of-type .care-chip'), chipsBox: h('.care-group .care-chips'), q: h('[data-step="3"] .care-q'), hd: h('[data-step="3"] .care-hd') }; })));
await b.close(); srv.close();
