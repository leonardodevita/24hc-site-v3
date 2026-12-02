// Static build for the 24 Hour Caregivers V3 prototype: copy/*.md -> dist/
import fs from 'node:fs';
import path from 'node:path';
import { SVC, g, v, page } from './lib.mjs';
import * as X from './sections.mjs';
import { carePage } from './care.mjs';
import { render2 } from './pages2.mjs';

const R = f => fs.readFileSync(new URL(f, import.meta.url), 'utf8');
const D = new URL('dist/', import.meta.url).pathname;
const out = (f, s) => { const p = path.join(D, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };

// ---------- copy: unpack shared blocks
const shared = {}; let cur;
for (const l of R('copy/shared.md').split('\n')) { if (l.startsWith('@@')) shared[cur = l.slice(2)] = []; else if (l && cur) shared[cur].push(l); }
const CITIES = Object.values(shared).find(b => b[0].startsWith('[California Map]')).slice(1).map(l => l.match(/^- \[(.+)\]\((.+)\)$/).slice(1));
const unpack = lines => lines.flatMap(l => l.startsWith('@cities ') ? ['[City Links]', ...CITIES.map(([c, u]) => `- [${l.slice(8)} in ${c}](${u})`)] : /^@[bL]\d+$/.test(l) ? unpack(shared[l.slice(1)]) : [l]);
const lines = k => unpack(R(`copy/${k}.md`).split('\n').filter(Boolean));

// ---------- copy: parse into sections
const KEYS = /^(Subhead|Body|Header|H3|Microcopy|CTA|Form Submit Message|Form Submit Microcopy|Caption|Form Fields):\s*(.*)$/;
function parse(ls) {
  const secs = []; let s, grp;
  const add = () => { secs.push(s = { eyebrow: '', title: '', lvl: 0, n: [] }); grp = null; };
  for (const l of ls) {
    let m;
    if (l === '---') { add(); s.sep = 1; continue; }
    if ((m = l.match(/^Eyebrow: (.*)/))) { add(); s.eyebrow = m[1]; continue; }
    if ((m = l.match(/^(#{1,2}) H[12]: (.*)/))) { if (!s || s.title || s.sep) add(); s.title = m[2]; s.lvl = m[1].length; continue; }
    if (!s) add();
    if ((m = l.match(/^(-+) (.*)/))) {
      if (!grp) s.n.push(grp = { t: 'g', label: '', arg: '', list: [] });
      let arr = grp.list; for (let i = 1; i < m[1].length; i++) arr = arr[arr.length - 1].c;
      arr.push({ v: m[2], c: [] }); continue;
    }
    grp = null;
    if ((m = l.match(/^\[([^\]]+)\]\s*(.*)$/))) {
      const t = { Button: 'btn', Link: 'link', 'Clickable phone number': 'phone' }[m[1]];
      s.n.push(t ? { t, v: m[2] } : (grp = { t: 'g', label: m[1], arg: m[2], list: [] })); continue;
    }
    if ((m = l.match(KEYS))) { s.n.push(m[1] === 'Form Fields' ? (grp = { t: 'g', label: m[1], arg: '', list: [] }) : { t: m[1], v: m[2] }); continue; }
    s.n.push({ t: 'p', v: l });
  }
  return secs;
}

// ---------- section dispatch
function render(s, c) {
  const y = render2(s, c); if (y) return y;
  if (s.lvl === 1) return c.key === 'home' ? X.heroHome(s, c.tsec) : c.key === 'hub' ? X.heroHub(s) : X.heroService(s, c.sv);
  const has = k => g(s, k);
  if (has('Contact Cards')) return X.finalCta(s);
  if (has('Service Tabs')) return X.tabs(s);
  if (has('Comparison Cards')) return X.compare(s);
  if (has('Checklist')) return X.checklist(s, c.photos[3]);
  if (has('Process Steps')) return X.process(s);
  if (has('Caregiver Profile Card')) return X.matching(s);
  if (has('Testimonial Cards')) return X.testimonials(s);
  if (has('Logo Carousel')) return X.ltc(s);
  if (has('Placeholder')) return X.faq(s);
  if (has('Blog Article Previews')) return X.blog(s, c.photos);
  if (has('California Map') || has('City Links')) return X.areas(s);
  if (has('Team Photo')) return X.team(s);
  if (has('Video Overlay')) return X.caregivers(s);
  if (has('Video')) return X.founder(s);
  if (has('Feature Cards')) return c.key === 'home' ? X.featuresHome(s) : X.features(s);
  if (has('Credibility Bar')) return X.why(s);
  if (/NO COMMITMENT/.test(s.eyebrow)) return X.noCommit(s);
  throw new Error(`Unhandled section in ${c.key}: ${s.title}`);
}
const PHOTOS = { home: ['heart', 'dementia', 'copd'], hub: ['companion', 'copd', 'reading'], s24: ['kitchen', 'p09', 'client', 'heart'], comp: ['laugh', 'companion', 'reading', 'client'], dem: ['dementia', 'walk', 'reading', 'man'], post: ['copd', 'walk', 'kitchen', 'companion'], resp: ['together', 'laugh', 'client', 'embrace'], hosp: ['heart', 'embrace', 'together', 'laugh'], whyus: ['heart', 'dementia', 'copd'], pasadena: ['heart', 'dementia', 'copd'] };
const P2 = [['whyus', 'why-us', [['Why Us']]], ['careers', 'careers', [['Careers']]], ['pasadena', 'locations/pasadena', [['Pasadena']]], ['blog', 'blog', [['Blog']]], ['article', 'blog/sundowning-in-dementia', [['Blog', '/blog'], ['Dementia & Alzheimer’s Care']]]];
const INFO = ['Serving communities across California.', 'HCO #194700206 Care Available 24/7'];

export function build() {
  const routes = [['home', ''], ['hub', 'services'], ...SVC.map(s => [s[0], 'services/' + s[1]])];
  for (const [key, route] of routes) {
    let secs = parse(lines(key));
    if (key === 'home') { const i = secs.findIndex(s => /NO COMMITMENT/.test(s.eyebrow)); secs.splice(i, 2, secs[i + 1], secs[i]); }
    const c = { key, sv: SVC.find(s => s[0] === key), photos: PHOTOS[key], tsec: secs.find(s => g(s, 'Testimonial Cards')) };
    out(path.join(route, 'index.html'), page({ title: `${secs[0].title} | 24 Hour Caregivers`, desc: v(secs[0], 'Subhead'), body: secs.map(s => render(s, c)).join('\n'), cls: 'pg-' + key, info: INFO }));
  }
  for (const [key, route, crumbs] of P2) {
    const secs = parse(lines(key)), body = key === 'article' ? secs.filter(s => !s.eyebrow && s.lvl === 2) : [];
    const c = { key, crumbs, body, photos: PHOTOS[key] };
    out(route + '/index.html', page({ title: `${secs[0].title} | 24 Hour Caregivers`, desc: v(secs[0], 'Subhead'), body: secs.filter(s => !body.includes(s)).map(s => render(s, c)).join('\n'), cls: 'pg-' + key, info: INFO }));
  }
  const care = parse(lines('care'));
  out('care-request/index.html', page({ title: 'Request Care | 24 Hour Caregivers', desc: v(care[1], 'Subhead'), body: carePage(care), cls: 'pg-care', bare: true }));
  out('404.html', page({ title: 'Page not found | 24 Hour Caregivers', desc: '', info: INFO, body: '<section class="sec sec--page"><div class="wrap head head--center"><p class="eyebrow">404</p><h1>We couldn’t find that page</h1><p class="lead">Head back home or tell us what you need.</p><div class="btns btns--center"><a class="btn btn--secondary" href="/"><span>Back to home</span></a></div></div></section>' }));
  out('site.css', fs.readdirSync(new URL('css/', import.meta.url)).sort().map(f => R('css/' + f)).join('\n'));
  out('site.js', R('site.js'));
}

if (process.argv.includes('--dump')) { const o = {}; for (const k of ['home', 'hub', ...SVC.map(s => s[0]), 'care']) o[k] = lines(k); console.log(JSON.stringify(o)); }
else {
  // The old copy-driven generator (build(), css/, site.js) is retired: every route is now a V3 page under v3/pages.
  fs.rmSync(D, { recursive: true, force: true });
  await (await import('./v3/build-home.mjs')).buildHome(D.replace(/\/$/, ''));
  if (!process.argv.includes('--no-img')) await (await import('./images.mjs')).images(path.join(D, 'img'));
  console.log('built', fs.readdirSync(D).join(' '));
}
