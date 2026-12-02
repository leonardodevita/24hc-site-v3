// V3 site build. Every page is hand-built from its Figma frame.
//   v3/shared/01-utility.html, 02-nav.html, 19-footer.html  -> header and footer of every page
//   v3/pages/<key>/page.mjs   -> export default { route, title, desc, body?, header?, footer?, bodyClass? }
//   v3/pages/<key>/*.html     -> section partials, concatenated in filename order (used when page.mjs has no body)
//   v3/css/*.css, v3/js/*.js  -> concatenated into /v3.css and /v3.js (shared by all pages)
//   assets/v3/*               -> /v3/*      assets/img/* -> /img/*
// Usage: node v3/build-home.mjs [outDir]   (default: dist)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const cat = dir => fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /\.(html|css|js)$/.test(f)).sort().map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') : '';
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export async function buildSite(out = path.join(ROOT, 'dist')) {
  fs.mkdirSync(path.join(out, 'v3'), { recursive: true });
  const header = R('v3/shared/01-utility.html') + '\n' + R('v3/shared/02-nav.html'), footer = R('v3/shared/19-footer.html');
  const routes = [];
  for (const key of fs.readdirSync(path.join(ROOT, 'v3/pages')).sort()) {
    const dir = path.join(ROOT, 'v3/pages', key);
    if (key.startsWith('_') || !fs.existsSync(path.join(dir, 'page.mjs'))) continue;
    const p = (await import(path.join(dir, 'page.mjs') + '?t=' + Date.now())).default;
    const body = p.body != null ? (typeof p.body === 'function' ? await p.body() : p.body) : cat(dir);
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.desc || '')}">
<meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#26285e">
<link rel="icon" href="/img/i-live-in.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Fraunces:opsz,wght,SOFT,WONK@9..144,600,0,1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/v3.css"><script>document.documentElement.classList.add('js');(function(){var d=document.documentElement;function z(){var w=window.innerWidth,k=w>=1024&&w<1440?w/1440:1;d.style.zoom=k===1?'':k;d.style.setProperty('--z',k)}z();addEventListener('resize',z)})()</script></head>
<body class="v3 pg-${key}${p.bodyClass ? ' ' + p.bodyClass : ''}">
${p.header === false ? '' : header}
<main id="main">
${body}
</main>
${p.footer === false ? '' : footer}
<script src="/v3.js" defer></script></body></html>`;
    const file = p.route === '/404' ? '404.html' : path.join(p.route, 'index.html');
    fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
    fs.writeFileSync(path.join(out, file), html);
    routes.push(p.route);
  }
  fs.writeFileSync(path.join(out, 'v3.css'), cat(path.join(ROOT, 'v3/css')));
  fs.writeFileSync(path.join(out, 'v3.js'), cat(path.join(ROOT, 'v3/js')));
  for (const [src, dst] of [['assets/v3', 'v3'], ['assets/img', 'img']]) {
    fs.mkdirSync(path.join(out, dst), { recursive: true });
    for (const f of fs.readdirSync(path.join(ROOT, src))) fs.copyFileSync(path.join(ROOT, src, f), path.join(out, dst, f));
  }
  return { out, routes };
}
export const buildHome = async out => (await buildSite(out)).out; // kept for the screenshot tools
if (import.meta.url === `file://${process.argv[1]}`) { const r = await buildSite(process.argv[2] ? path.resolve(process.argv[2]) : undefined); console.log('built ->', r.out, r.routes.join(' ')); }
