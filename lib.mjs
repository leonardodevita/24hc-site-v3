export const PHONE = '(866) 681-7778', TEL = 'tel:+18666817778', LIVE = 'https://www.24hourcaregivers.com';
// key, slug, name, icon, photo, match keyword
export const SVC = [
  ['s24', '24-hour-home-care', '24-Hour Home Care', '24-hour', 'kitchen', '24-Hour'],
  ['comp', 'home-care-and-companionship', 'Home Care & Companion Care', 'companionship', 'laugh', 'Companion'],
  ['dem', 'dementia-and-alzheimers-care', 'Dementia & Alzheimer’s Care', 'memory-care', 'walk', 'Dementia'],
  ['post', 'post-hospital-care', 'Post-Hospital Care', 'post-hospital', 'copd', 'Post-Hospital'],
  ['resp', 'respite-care', 'Respite Care', 'respite', 'together', 'Respite'],
  ['hosp', 'hospice-care', 'Hospice Care', 'hospice', 'heart', 'Hospice'],
];
export const svcOf = t => SVC.find(s => t.includes(s[5]));
export const svcUrl = s => '/services/' + s[1];

export const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const rich = t => esc(t).replace(/\((\d{3})\) (\d{3})-(\d{4})/g, '<a class="tel" href="tel:+1$1$2$3">($1)&nbsp;$2-$3</a>');
export const hx = t => esc(t).replace(/[^\s-]+(-[^\s-]+)+/g, '<span class="nw">$&</span>');
export const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const sv = (d, w = 18, a = '') => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${a}>${d}</svg>`;
export const S = {
  arrow: sv('<path d="M7 17 17 7M8 7h9v9"/>', 16),
  right: sv('<path d="M5 12h14M13 6l6 6-6 6"/>', 16),
  phone: sv('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>', 16),
  check: sv('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 16),
  chev: sv('<path d="m6 9 6 6 6-6"/>', 14),
  play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.5-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
  pin: sv('<path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', 14),
  shield: sv('<path d="M12 3 5 6v5.5c0 4.3 2.9 7.7 7 9.5 4.1-1.8 7-5.2 7-9.5V6z"/><path d="m9 12 2 2 4-4"/>', 14),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 14),
  menu: sv('<path d="M4 7h16M4 12h16M4 17h16"/>', 22),
  x: sv('<path d="M6 6l12 12M18 6 6 18"/>', 22),
  back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>', 16),
};
export const stars = (n = 5) => `<span class="stars" aria-label="${n} out of 5 stars">${S.star.repeat(n)}</span>`;
export const ic = (n, c = '') => `<img class="ic ${c}" src="/img/i-${n}.png" alt="" width="48" height="48" loading="lazy">`;
export const img = (n, alt = '', c = '', eager) => `<img class="${c}" src="/img/${n}.webp" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

export function href(label) {
  const l = label.toLowerCase();
  if (l.startsWith('call')) return TEL;
  if (l.includes('call back')) return '#callback';
  if (l.includes('request care') || l.includes('free match')) return '/care-request';
  if (l.includes('24-hour home care')) return '/services/24-hour-home-care';
  if (l.startsWith('learn more about') && svcOf(label)) return svcUrl(svcOf(label));
  if (/services$/.test(l)) return '/services';
  if (l.includes('appl')) return '/careers#apply';
  if (l.includes('requirements')) return '#requirements';
  if (l.includes('directions')) return 'https://www.google.com/maps/search/?api=1&query=260+S+Los+Robles+Ave+Pasadena+CA+91101';
  if (l.includes('articles')) return '/blog';
  if (l.includes('guide') || l.includes('locations')) return LIVE + (l.includes('guide') ? '/blog' : '/locations');
  if (l.includes('reviews')) return 'https://www.google.com/search?q=24+Hour+Caregivers+reviews';
  if (l.includes('service areas')) return LIVE + '/locations';
  if (l.includes('insurance') || l.includes('claims')) return '/#insurance';
  if (l.includes('our caregivers')) return '/why-us#caregivers';
  if (l.includes('about 24') || l.includes('our story')) return '/why-us';
  return '/care-request';
}
const ext = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
// kind: primary | secondary | inverse | phone | ghost
export function btn(label, kind, h) {
  h = h || href(label);
  if (!kind) kind = h.startsWith('tel:') ? 'phone' : 'primary';
  const chip = kind === 'phone' ? `<i class="chip">${S.phone}</i>` : `<i class="chip">${S.arrow}</i>`;
  return kind === 'phone'
    ? `<a class="btn btn--phone" href="${h}">${chip}<span>${esc(label)}</span></a>`
    : `<a class="btn btn--${kind}" href="${h}"${ext(h)}><span>${esc(label)}</span>${chip}</a>`;
}
export const a = (label, h, c = 'link') => `<a class="${c}" href="${h}"${ext(h)}>${esc(label)}</a>`;
export const eyebrow = (t, c = '') => t ? `<p class="eyebrow ${c}">${esc(t)}</p>` : '';
export const sentence = t => (t.charAt(0) + t.slice(1).toLowerCase()).replace(/\bw-2\b/, 'W-2');

// ---------- section tree helpers
export const g = (s, label) => s.n.find(x => x.t === 'g' && x.label.startsWith(label));
export const gl = (s, label) => (g(s, label) || { list: [] }).list;
export const v = (s, t) => (s.n.find(x => x.t === t) || {}).v || '';
export const all = (s, t) => s.n.filter(x => x.t === t).map(x => x.v);
export const tag = it => { const c = it.c.find(x => x.v.startsWith('[Tag] ')); return c ? c.v.slice(6) : ''; };
export const kids = it => it.c.filter(x => !/^\[(Tag|Button|Link)\] /.test(x.v) && !/^Tags: /.test(x.v));
export const sub = (it, p) => { const c = it.c.find(x => x.v.startsWith(p)); return c ? c.v.slice(p.length) : ''; };
export const head = (s, o = {}) => `<div class="head ${o.c || ''}" data-rv>${eyebrow(s.eyebrow, o.e)}<h2>${hx(s.title)}</h2>${v(s, 'Subhead') ? `<p class="lead">${rich(v(s, 'Subhead'))}</p>` : ''}${o.body !== false && v(s, 'Body') && !o.noBody ? `<p class="lead">${rich(v(s, 'Body'))}</p>` : ''}</div>`;

// ---------- chrome
const CITY = ['Los Angeles', 'Pasadena', 'San Diego', 'Orange County', 'Palm Desert', 'Sherman Oaks', 'Long Beach', 'Fresno'];
export function nav(info) {
  const svc = SVC.map(s => `<a class="mm-item" href="${svcUrl(s)}">${ic(s[3])}<span><b>${esc(s[2])}</b></span></a>`).join('');
  const cities = CITY.map(c => c === 'Pasadena' ? '<a href="/locations/pasadena">Pasadena</a>' : `<a href="${LIVE}/${slug(c)}" target="_blank" rel="noopener">${c}</a>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="info"><div class="wrap"><p>${S.pin}<span>${esc(info[0])}</span></p><p><span>${S.shield}HCO #194700206</span><span>${S.clock}Care Available 24/7</span></p></div></div>
<header class="nav" id="nav"><div class="nav-pill">
<a class="logo" href="/" aria-label="24 Hour Caregivers, home"><img src="/img/logo.png" alt="24Hr Caregivers" width="164" height="42"></a>
<nav class="nav-links" aria-label="Main">
<div class="has-mm"><a href="/services" aria-haspopup="true">Services ${S.chev}</a>
<div class="mm"><div class="mm-grid"><div><p class="mm-t">Care services</p><div class="mm-svc">${svc}</div><a class="mm-all" href="/services">View all services ${S.right}</a></div>
<a class="mm-card" href="/care-request">${img('laugh-s', '', '')}<span><b>Find the right Caregiver</b><em>Free match, about 60 seconds ${S.right}</em></span></a></div>
<div class="mm-foot"><span>${S.check} Free consultation</span><span>${S.check} No long-term contract</span><a href="${TEL}">${S.phone} ${PHONE}</a></div></div></div>
<a href="/why-us">Why Choose Us</a><a href="/why-us#caregivers">Our Caregivers</a>
<div class="has-mm"><a href="/#areas" aria-haspopup="true">Service Areas ${S.chev}</a><div class="mm mm--sm"><p class="mm-t">Home care across California</p><div class="mm-cities">${cities}</div><a class="mm-all" href="${LIVE}/locations" target="_blank" rel="noopener">View all service areas ${S.right}</a></div></div>
<div class="has-mm"><a href="/#guides" aria-haspopup="true">Resources ${S.chev}</a><div class="mm mm--sm"><p class="mm-t">Resources for families</p><div class="mm-cities"><a href="/#guides">Care guides</a><a href="/#faq">FAQ</a><a href="/#insurance">Long-term care insurance</a><a href="/#process">How care works</a><a href="/#reviews">Client testimonials</a><a href="/blog">Blog</a></div></div></div>
</nav>
<a class="nav-tel" href="${TEL}">${S.phone}<span>${PHONE}</span></a>
${btn('Request Care', 'primary')}
<button class="burger" aria-label="Open menu" aria-expanded="false">${S.menu}${S.x}</button>
</div>
<div class="drawer" id="drawer"><div class="drawer-in">
<details open><summary>Services ${S.chev}</summary>${SVC.map(s => `<a href="${svcUrl(s)}">${esc(s[2])}</a>`).join('')}<a href="/services">View all services</a></details>
<a href="/why-us">Why Choose Us</a><a href="/why-us#caregivers">Our Caregivers</a><a href="/locations/pasadena">Service Areas</a><a href="/blog">Blog</a><a href="/careers">Careers</a>
<div class="drawer-cta">${btn('Request Care', 'primary')}${btn('Call ' + PHONE, 'phone')}</div></div></div>
</header>`;
}
export function footer() {
  const col = (t, links) => `<div><p class="f-t">${t}</p>${links.map(([l, h]) => a(l, h, '')).join('')}</div>`;
  return `<footer class="footer"><div class="footer-card">
<div class="f-top"><div class="f-brand"><img src="/img/logo-white.png" alt="24Hr Caregivers" width="200" height="51" loading="lazy"><p>Family-owned in-home care for seniors and adults with disabilities across California.</p><div class="f-cta">${btn('Request Care', 'primary')}${btn('Call ' + PHONE, 'phone')}</div></div>
<div class="f-cols">${col('Services', SVC.map(s => [s[2], svcUrl(s)]))}${col('Company', [['Why Choose Us', '/why-us'], ['Our Caregivers', '/why-us#caregivers'], ['Meet Our Care Team', '/#team'], ['Pasadena Home Care', '/locations/pasadena'], ['Careers', '/careers']])}${col('Resources', [['All services', '/services'], ['FAQ', '/#faq'], ['Blog', '/blog'], ['Long-term care insurance', '/#insurance'], ['Service areas', '/#areas']])}</div></div>
<div class="f-bot"><p>© 2026 24 Hour Caregivers · Licensed Home Care Organization HCO #194700206</p><p>${a('Privacy Policy', LIVE + '/privacy-policy', '')}${a('Terms of Service', LIVE + '/terms-of-service', '')}</p></div>
</div></footer>
<div class="mbar"><a href="${TEL}">${S.phone} Call</a>${btn('Request Care', 'primary')}</div>`;
}
export function page({ title, desc, body, cls = '', info, bare }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#26285e">
<link rel="icon" href="/img/i-live-in.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/site.css"><script>document.documentElement.classList.add('js')</script></head>
<body class="${cls}">${bare ? '' : nav(info)}<main id="main">${body}</main>${bare ? '' : footer()}<script src="/site.js" defer></script></body></html>`;
}
