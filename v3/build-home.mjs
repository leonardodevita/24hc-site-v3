// V3 site build. Every page is hand-built from its Figma frame.
//   v3/shared/01-utility.html, 02-nav.html, 19-footer.html  -> header and footer of every page
//   v3/pages/<key>/page.mjs   -> export default { route, title, desc, body?, header?, footer?, bodyClass? }
//   v3/pages/<key>/*.html     -> section partials, concatenated in filename order (used when page.mjs has no body)
//   <who-card></who-card> in any partial -> the shared "Who needs care?" card (v3/lib/who.mjs)
//   v3/css/*.css, v3/js/*.js  -> concatenated into /v3.css and /v3.js (shared by all pages)
//   assets/v3/*               -> /v3/*      assets/img/* -> /img/*
// Usage: node v3/build-home.mjs [outDir]   (default: dist)
import fs from 'node:fs';
import path from 'node:path';
import { whoCard } from './lib/who.mjs';
import { inTextLinks, schema } from './lib/seo.mjs';
import { liveLinks } from './lib/live.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const R = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const cat = dir => fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /\.(html|css|js)$/.test(f)).sort().map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n') : '';
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Links whose own page is not built yet point at stand-ins in the partials (every city at Pasadena,
// every article at the sundowning post, some nav items at a section of Home or Why Us).
// Mark them data-tbd: v3/js/tbd.js shows a "To be built at a later phase." message on click instead of navigating.
function stubLinks(html) {
  const re = /<a\b([^>]*?)href="(\/locations\/pasadena|\/blog\/sundowning-in-dementia)"([^>]*)>([\s\S]*?)<\/a>/g;
  const links = [...html.matchAll(re)].map(m => {
    const attrs = m[1] + m[3];
    if (m[2].includes('#')) return { generic: false, real: /data-mega/.test(attrs) }; // the mega menu trigger keeps working
    const label = (m[4].replace(/<[^>]+>/g, ' ') + ' ' + ((attrs.match(/aria-label="([^"]*)"/) || [])[1] || '')).replace(/\s+/g, ' ').trim();
    const generic = /^(Read article|Read the guide)?$/.test(label);
    const real = m[2].startsWith('/loc') ? /^Pasadena\b/.test(label) || /(^|[^h] )Pasadena\b/.test(label) && !/South Pasadena/.test(label) : /Sundowning/.test(label);
    return { generic, real, empty: !m[4].replace(/<[^>]+>/g, '').trim() };
  });
  // image and "Read article" links carry no title: take the verdict of the titled link in the same card
  links.forEach((l, i) => { if (l.generic) { const o = l.empty ? links.slice(i + 1).find(x => !x.generic) : links.slice(0, i).reverse().find(x => !x.generic); l.real = !!(o && o.real); } });
  let i = 0;
  return html.replace(re, (all, a, href, b, inner) => links[i++].real ? all : `<a${a}href="#" data-tbd${b}>${inner}</a>`)
    .replace(/action="\/newsletter" method="post"/g, 'action="#" data-tbd');
}

// Eyebrows are plain capitals: no dot, dash or pill (Globals notes, applied site-wide 2026-12-22; styles in zzzz-eyebrow.css).
// The partials still carry the old marker image or dot: drop it from the markup.
function plainEyebrows(html) {
  return html.replace(/(<(p|span|div)\b[^>]*class="[^"]*(?:eyebrow|svc00-eb|loc02-pill|s08-pill|s09-pill|s10-pill|d16-pill)[^"]*"[^>]*>)([\s\S]*?)(<\/\2>)/g, (all, open, tag, inner, close) => open + inner.replace(/^\s*(?:<img\b[^>]*>|<i\b[^>]*><\/i>|<span\b[^>]*aria-hidden="true"[^>]*><\/span>)\s*/, '') + close);
}

// Navigation: mark the current page (aria-current="page") on the top bar and inside the mega menu panels,
// and the current section on the top bar (any /services/* page marks Services, and so on). Styles in v3/css/zzzz-nav-states.css.
const SECTION = [
  [/^\/(services|veterans-home-care-program)(\/|$)/, '/services'],
  [/^\/(service-areas|locations|alhambra)(\/|$)/, '/service-areas'],
  [/^\/(resources|blog|faq|long-term-care-insurance|careers|caregiver-application)(\/|$)|\/jobs$/, '/resources'],
  [/^\/(about-us|why-us|our-caregivers|testimonials|contact-us)(\/|$)/, '/about-us'],
];
function markNav(header, route) {
  const sect = (SECTION.find(([re]) => re.test(route)) || [])[1];
  return header.replace(/<a class="(s02-item|s02-link[^"]*|s02-svc|s02-post)" href="([^"#]+)"/g, (all, cls, href) => {
    if (href === route) return `${all} aria-current="page"`;
    if (cls === 's02-item' && href === sect) return all.replace('class="s02-item"', 'class="s02-item is-section"');
    return all;
  });
}

// The two forms only live in the popup: a direct visit opens the site page they belong to with the popup on top
// (?full=1 still shows the bare form, for the screenshot tools).
const toPopup = (page, form) => `if(self===top&&!/[?&]full=1/.test(location.search))location.replace('${page}?form=${form}'+location.search.replace('?','&'));`;
const FORM_ONLY = { '/care-request': toPopup('/', 'care'), '/caregiver-application': toPopup('/careers', 'application') };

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
<link rel="icon" type="image/png" sizes="48x48" href="/v3/favicon-48.png"><link rel="icon" type="image/png" sizes="512x512" href="/v3/favicon-512.png"><link rel="apple-touch-icon" href="/v3/apple-touch-icon.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Fraunces:opsz,wght,SOFT,WONK@9..144,600,0,1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/v3.css"><script>${FORM_ONLY[p.route] || ''}document.documentElement.classList.add('js');(function(){var d=document.documentElement;function z(){var w=window.innerWidth,k=w>=1024&&w<1440?w/1440:1;d.style.zoom=k===1?'':k;d.style.setProperty('--z',k)}z();addEventListener('resize',z)})();document.addEventListener('click',function(e){var a=!window.careModal&&!e.button&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&e.target.closest&&e.target.closest('a[href^="/care-request"],a[href^="/caregiver-application"]');if(a&&!/pg-(care|apply)( |$)/.test(document.body.className)){e.preventDefault();window.__careEarly=a}},true)</script></head>
<body class="v3 pg-${key}${p.bodyClass ? ' ' + p.bodyClass : ''}"${p.lead ? ` data-lead="${p.lead}"` : ''}>
<a class="np-skip" href="#main">Skip to main content</a>
${p.header === false ? '' : header}
<main id="main" tabindex="-1">
${body}
</main>
${p.footer === false ? '' : footer}
<script src="/v3.js" defer></script></body></html>`;
    const file = p.route === '/404' ? '404.html' : path.join(p.route, 'index.html');
    fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
    // <who-card></who-card> in a partial is the shared "Who needs care?" card (v3/lib/who.mjs)
    const done = markNav(liveLinks(stubLinks(plainEyebrows(inTextLinks(html, p.route)).replace(/<who-card><\/who-card>/g, () => whoCard()))), p.route);
    fs.writeFileSync(path.join(out, file), done.replace('</head>', () => schema(done, p) + '</head>'));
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
