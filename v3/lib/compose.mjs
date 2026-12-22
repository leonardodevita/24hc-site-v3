// Compose a page from existing section partials (same markup and classes) with new copy.
// Used by the pages added on 2026-12-09 (Resources, FAQs, Long-Term Care Insurance, Service Areas, About Us, Our Caregivers):
// their Figma frames are built from the same sections as Home, Hub, Why Us and Careers.
import fs from 'node:fs';
import { parse } from 'node-html-parser';
import { REVIEWS } from './reviews.mjs';
import { FAQS } from './faqs.mjs';
export { REVIEWS };

export const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
import { AREAS } from './areas.mjs';
const read = f => fs.readFileSync(new URL('../pages/' + f, import.meta.url), 'utf8');
export const TEL = 'tel:+18666817778';
const ARROW = '<i class="chip"><span class="ico"><img class="d" src="/v3/btn-arrow-up-right.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></i>';
export const btn = (label, href = '/care-request') => `<a class="btn btn--primary" href="${href}"><span>${esc(label)}</span>${ARROW}</a>`;
export const btnSecondary = (label, href) => `<a class="btn btn--secondary" href="${href}"><span>${esc(label)}</span><span class="ico"><img class="d" src="/v3/btn-arrow-right-b.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></a>`;
export const btnInverse = (label, href) => `<a class="btn btn--inverse" href="${href}"><span>${esc(label)}</span><span class="ico"><img class="d" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-inv-hover.svg" alt="" width="18" height="18"></span></a>`;
export const btnPhone = (label = '(866) 681-7778', href = TEL) => `<a class="btn btn--phone" href="${href}"><i class="chip"><span class="ico"><img class="d" src="/v3/btn-phone.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-phone-hover.svg" alt="" width="18" height="18"></span></i><span>${esc(label)}</span></a>`;
const DOT = '<img src="/v3/why-dot.svg" alt="" width="8" height="8">';
export const eyebrow = (t, cls = '') => `<p class="why00-eyebrow ${cls}">${DOT}<span>${esc(t)}</span></p>`;

// Set the text of an element, keeping its element children (icons, dots) in place.
function setText(el, value) {
  const kids = el.childNodes.filter(c => c.nodeType === 1);
  if (!kids.length) { el.set_content(esc(value)); return; }
  const span = kids.find(c => c.rawTagName === 'span' && !c.querySelector('img,svg') && c.text.trim());
  if (span && !el.childNodes.some(c => c.nodeType === 3 && c.rawText.trim())) { span.set_content(esc(value)); return; }
  let done = false;
  for (const c of [...el.childNodes]) if (c.nodeType === 3) { if (c.rawText.trim() && !done) { c.rawText = esc(value); done = true; } else if (c.rawText.trim()) c.rawText = ''; }
  if (!done) el.insertAdjacentHTML('beforeend', esc(value));
}

// sec('hub/08-faq.html', $ => { ... }) returns the section HTML after the edits.
export function sec(file, fn) {
  const root = parse(read(file), { comment: false });
  const s = root.querySelector('section');
  const need = (sel, i = 0) => { const el = s.querySelectorAll(sel)[i]; if (!el) throw new Error(`compose: "${sel}"[${i}] not found in ${file}`); return el; };
  const $ = {
    s, all: sel => s.querySelectorAll(sel), one: need,
    text: (sel, value, i = 0) => { setText(need(sel, i), value); return $; },
    texts: (sel, values) => { values.forEach((v, i) => v != null && setText(need(sel, i), v)); return $; },
    html: (sel, html, i = 0) => { need(sel, i).set_content(html); return $; },
    remove: (sel, i) => { const els = s.querySelectorAll(sel); (i == null ? els : [els[i]]).forEach(e => e && e.remove()); return $; },
    attr: (sel, k, v, i = 0) => { need(sel, i).setAttribute(k, v); return $; },
    hrefs: (sel, href) => { s.querySelectorAll(sel).forEach(e => e.setAttribute('href', href)); return $; },
    // keep exactly n elements matching sel (siblings): clone the last one or drop the extras
    count: (sel, n) => { let els = s.querySelectorAll(sel); if (!els.length) throw new Error(`compose: "${sel}" not found in ${file}`); while (els.length > n) { els[els.length - 1].remove(); els = s.querySelectorAll(sel); } while (els.length < n) { els[els.length - 1].insertAdjacentHTML('afterend', els[els.length - 1].toString()); els = s.querySelectorAll(sel); } return $; },
    after: (sel, html, i = 0) => { need(sel, i).insertAdjacentHTML('afterend', html); return $; },
    before: (sel, html, i = 0) => { need(sel, i).insertAdjacentHTML('beforebegin', html); return $; },
    append: (sel, html, i = 0) => { need(sel, i).insertAdjacentHTML('beforeend', html); return $; },
    id: v => { s.setAttribute('id', v); return $; },
    cls: v => { s.setAttribute('class', (s.getAttribute('class') + ' ' + v).trim()); return $; },
  };
  s.querySelectorAll('[data-node-id]').forEach(e => e.removeAttribute('data-node-id'));
  s.setAttribute('class', s.getAttribute('class').replace(/\s+dk\b/, ''));
  if (fn) fn($);
  return s.toString();
}

// ---------- shared sections of the new pages ----------
// Breadcrumb trail: [[label, href], ..., [current label]]. The last item is the current page.
export const crumbs = (items, dark) => `<nav class="np-crumb${dark ? ' np-crumb--dk' : ''}" aria-label="Breadcrumb"><ol>${items.map(([t, href], i) => `<li>${i < items.length - 1 ? `<a href="${href}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`}</li>`).join('')}</ol></nav>`;

// Compact indigo hero (Services Hub hero) with breadcrumb, optional eyebrow, CTA row and microcopy.
export const darkHero = o => sec('hub/02-hero.html', $ => {
  $.cls('np-hero').text('h1', o.h1).text('.hub02-sub', o.sub);
  $.remove('.np-crumb'); if (o.crumbs) $.before('h1', crumbs(o.crumbs, true));
  if (o.eyebrow) $.before('h1', `<p class="np-hero-eyebrow">${esc(o.eyebrow)}</p>`);
  let extra = '';
  if (o.btn) extra += `<div class="np-hero-actions">${btn(o.btn)}<p class="np-hero-call">or call <a href="${TEL}">(866) 681-7778</a></p></div>`;
  if (o.micro) extra += `<p class="np-hero-micro">${esc(o.micro)}</p>`;
  if (extra) $.after('.hub02-sub', extra);
});

// Light hero with photo (Why Us hero).
export const lightHero = o => sec('whyus/03-hero.html', $ => {
  $.text('.why03-crumb span', o.crumb).text('.why00-eyebrow', o.eyebrow).text('h1', o.h1).text('.why03-sub', o.sub);
  $.html('.why03-ctas', btn(o.btn || 'Request Care') + (o.btn2 ? btnSecondary(o.btn2[0], o.btn2[1]) : btnPhone()));
  if (o.noRatings) $.remove('.s03-ratings');
  if (o.photo) { const img = $.one('.why03-photo img'); img.setAttribute('src', o.photo); img.removeAttribute('srcset'); img.removeAttribute('style'); img.setAttribute('class', 'np-cover'); }
  $.cls('np-lhero');
});

let faqN = 0;
// FAQ block (Services Hub FAQ). qs: [question, answer?]. Each block gets its own ids and the np accordion script.
export const faq = o => sec('hub/08-faq.html', $ => {
  const k = 'npf' + (++faqN);
  $.id(o.id || 'faq').text('.hub08-eyebrow', o.eyebrow || 'Frequently asked questions').text('.hub08-left h2', o.h2);
  if (o.sub) $.text('.hub08-sub', o.sub); else if (o.sub === false) $.remove('.hub08-sub');
  if (o.help === false) $.remove('.hub08-help'); else if (typeof o.help === 'string') $.text('.hub08-help-p', o.help);
  $.count('.hub08-item', o.qs.length);
  const acc = $.one('.hub08-acc'); acc.removeAttribute('data-s15-accordion'); acc.setAttribute('data-np-acc', '');
  $.all('.hub08-item').forEach((it, i) => {
    const open = i === 0 && o.open !== false; const cls = it.getAttribute('class').replace(/\s*is-open/, '') + (open ? ' is-open' : ''); it.setAttribute('class', cls);
    const b = it.querySelector('.hub08-btn'), p = it.querySelector('.hub08-panel');
    b.setAttribute('id', `${k}-q${i}`); b.setAttribute('aria-controls', `${k}-a${i}`); b.setAttribute('aria-expanded', String(open));
    p.setAttribute('id', `${k}-a${i}`); p.setAttribute('aria-labelledby', `${k}-q${i}`);
    it.querySelector('.hub08-qt').set_content(esc(o.qs[i][0]));
    const a = o.qs[i][1]; it.querySelector('.hub08-a').set_content(a && a.startsWith('<') ? a : `<p>${esc(a || '[Placeholder] Answer pending from the 24HC FAQ List (core) document.')}</p>`);
  });
  if (o.dark) $.cls('dk');
  if (o.cls) $.cls(o.cls);
});
// Questions and answers by number, from the 24HC FAQ List (core) doc.
export const faqRefs = nums => nums.map(n => FAQS[n] || [`FAQ ${n} · [Question from the 24HC FAQ List]`]);

export const testimonials = o => sec('hub/07-testimonials.html', $ => { $.text('.hub07-eyebrow', o.eyebrow || 'Client testimonials').text('.hub07-head h2', o.h2); if (o.sub) $.text('.hub07-sub', o.sub);
  if (o.items) $.all('.hub07-card').forEach((c, i) => { const t = o.items[i]; if (!t) return; c.querySelector('blockquote').set_content(esc(t.text)); c.querySelector('.hub07-avatar').set_content(esc(t.name[0])); c.querySelector('.hub07-name').set_content(`<b>${esc(t.name)}</b><span>${esc(t.from)}</span>`); });
  if (o.href) $.hrefs('.hub07-foot .btn', o.href);
});

export const finalCta = (o = {}) => sec('hub/11-final-cta.html', $ => { $.cls('np-wide'); if (o.h2) $.text('.hub11-head h2', o.h2); if (o.sub) $.text('.hub11-sub', o.sub); if (o.title) $.text('.hub11-title', o.title);
  // The copy doc says "a service agreement" on the newer pages and "the service agreement" on Home, Services and the service pages.
  if (o.agreement) { const n = $.one('.hub11-note'); n.set_content(n.innerHTML.replace('sign a service agreement', `sign ${o.agreement} service agreement`)); } });

// Service areas: list of the 16 areas + California map (dark).
// City picker, the same on every map of the site (Service Areas, Home, Services, About, Resources). Desktop: a two-column list of the 16 areas with the card of the selected one below it,
// beside a map of the same height with one pin per area. Below 1024px all the cards stay visible and the picker is hidden.
// Pin positions are the tip minus 14/36px on the 584x848 artboard. The last four are placed from their coordinates.
const PINS = { 'Thousand Oaks': [289, 592], 'Los Angeles': [319, 600], 'Pasadena': [335, 588], 'San Diego': [383.5, 674.3], 'Palm Desert': [423.5, 614.2], 'Orange County': [344, 616], 'Sherman Oaks': [305, 585], 'Santa Clarita Valley': [307, 567], 'Redondo Beach': [313, 618], 'Fresno': [239.9, 424.6], 'Santa Rosa': [92.6, 313], 'Bakersfield': [280.5, 511.8], 'Beverly Hills': [304, 603], 'San Bernardino': [373.2, 591.3], 'Antelope Valley': [327, 554], 'Long Beach': [328, 618] };
// Greater Los Angeles: small pins, nudged up to 11px on the artboard so that every one can be seen and clicked.
const NEAR = new Set(['Thousand Oaks', 'Los Angeles', 'Pasadena', 'Orange County', 'Sherman Oaks', 'Santa Clarita Valley', 'Redondo Beach', 'Beverly Hills', 'Long Beach', 'Antelope Valley']);
const picker = html => {
  const r = parse(html), slug = c => 'area-' + c.toLowerCase().replace(/\s+/g, '-');
  const cards = r.querySelectorAll('.hub10-area'), cities = cards.map(a => a.querySelector('.hub10-city').text.trim());
  cities.forEach((c, i) => { if (!PINS[c]) throw new Error('areas: no pin for ' + c); const li = cards[i].parentNode; li.setAttribute('id', slug(c)); li.setAttribute('class', i ? 'sa-item' : 'sa-item is-active'); });
  r.querySelector('.hub10-offices').insertAdjacentHTML('beforebegin', `<div class="sa-pick" role="group" aria-label="Select a service area">${cities.map((c, i) => `<button class="sa-btn" type="button" aria-pressed="${i === 0}" aria-controls="${slug(c)}">${esc(c)}</button>`).join('')}</div>`);
  const old = r.querySelectorAll('.hub10-pin');
  old[0].insertAdjacentHTML('beforebegin', cities.map((c, i) => `<img class="hub10-pin sa-pin${NEAR.has(c) ? ' sa-pin--s' : ''}${i ? '' : ' is-active'}" src="/v3/hub-pin${i ? '' : '-la'}.svg" alt="" title="${esc(c)}" width="28" height="36" style="left:${PINS[c][0]}px;top:${PINS[c][1]}px">`).join(''));
  old.forEach(p => p.remove());
  r.querySelectorAll('.hub10-label').filter(l => /Greater Los Angeles/.test(l.text)).forEach(l => l.remove());
  return r.toString();
};

const served = city => AREAS[city] ? `<span class="np-area-served">Communities served: ${esc(AREAS[city].served)}</span>` : '';
export const areas = (o = {}) => picker(sec('hub/10-areas.html', $ => {
  if (o.eyebrow) $.text('.hub10-eyebrow', o.eyebrow); if (o.h2) $.text('.hub10-head h2', o.h2); if (o.sub) $.text('.hub10-sub', o.sub);
  if (o.count) $.text('.hub10-count', o.count);
  $.all('.hub10-area').forEach(a => { const c = a.querySelector('.hub10-city'), city = c.text.trim(); if (o.view) a.querySelector('.hub10-view').set_content(esc(o.view(city))); c.insertAdjacentHTML('afterend', (o.meta || served)(city)); });
  if (o.note) $.after('.hub10-offices', `<p class="np-areas-note">${o.note}</p>`);
  // a link that is not a service area (Resources: the national Eldercare Locator) sits under the picker
  if (o.first) $.after('.hub10-loc', `<a class="sa-first" href="${o.first.href}" target="_blank" rel="noopener"><span class="serif">${esc(o.first.t)}</span><span>${esc(o.first.d)}</span></a>`);
  if (o.noButton) $.remove('.frame > .btn, .hub10-in > .btn'); else $.hrefs('.btn--inverse', '/service-areas');
  if (o.light) $.cls('np-areas-lt');
  if (o.id) $.id(o.id);
}));

// Generic header + card grid used where Figma uses the icon-card grid.
const ICON = { home: 'car-06-home.svg', users: 'why-05-users.svg', shield: 'car-05-shield.svg', book: 'why-05-book.svg', calendar: 'car-05-calendar.svg', dollar: 'car-05-dollar.svg', hand: 'car-06-hand.svg', heart: 'car-06-heart.svg', eye: 'car-06-eye.svg', car: 'car-06-car.svg', award: 'why-09-award.svg', phone: '08-icon-phone.svg', help: 'hub-icon-help.svg', clock: 'hub-icon-clock.svg' };
export const ico = k => `<span class="np-ico"><img src="/v3/${ICON[k] || ICON.home}" alt="" width="26" height="26"></span>`;
export const link = (label, href) => `<a class="np-link" href="${href}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">→</span></a>`;
export const card = c => `<li class="np-card${c.ph ? ' np-card--ph' : ''}">${ico(c.i)}<h3 class="np-t">${esc(c.t)}</h3><p class="np-d">${esc(c.d)}</p>${c.phone || c.link ? `<div class="np-contact">${c.phone ? btnPhone(c.phone[0], c.phone[1]) : ''}${c.link ? link(c.link[0], c.link[1]) : ''}</div>` : ''}</li>`;
export const head = o => `<header class="np-head${o.center ? ' np-head--center' : ''}">${eyebrow(o.eyebrow)}<h2 class="serif np-h2">${esc(o.h2)}</h2>${o.lead ? `<p class="np-lead">${esc(o.lead)}</p>` : ''}</header>`;
export const cards = o => `<section class="np-sec${o.dark ? ' dk' : ''}${o.alt ? ' np-alt' : ''}${o.cls ? ' ' + o.cls : ''}"${o.id ? ` id="${o.id}"` : ''}><div class="frame np-in">${head(o)}${o.cards && o.cards.length ? `<ul class="np-grid np-grid--${o.cols || 3}">${o.cards.map(card).join('')}</ul>` : ''}${o.after || ''}</div></section>`;

// Full-width photo band: a visual pause between content sections (no copy on it).
export const photo = (file, alt, pos = '50% 50%') => `<section class="np-photo"><img src="/v3/${file}" alt="${esc(alt)}" width="1600" height="900" loading="lazy" decoding="async" style="object-position:${pos}"></section>`;

// Veterans Program banner (Home partial), shared by Home, Services and the location pages.
export const vetBanner = body => sec('home/12z-veterans.html', $ => { if (body) $.text('.vet-p', body); $.cls('dk'); });
