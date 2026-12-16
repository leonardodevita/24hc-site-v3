// Sections redesigned in Figma on 2026-12-16 (page "High Fidelity Wireframes - FINAL").
// Long-Term Care Insurance 1015:2977, About Us 1016:2708, Our Caregivers 1017:2829.
// Styles: v3/css/zzzz-d16.css. Icons: assets/v3/bi-*.svg (brand icon set 962:3767). Photos: assets/v3/d16-*.webp.
import { esc, btn, btnPhone, eyebrow, crumbs, TEL } from './compose.mjs';

const bi = (k, size = 28) => `<img src="/v3/bi-${k}.svg" alt="" width="${size}" height="${size}" loading="lazy">`;
const tile = (k, cls = '', size = 28) => `<span class="d16-tile ${cls}" aria-hidden="true">${bi(k, size)}</span>`;
const pill = t => `<p class="d16-pill">${esc(t)}</p>`;
const pic = (file, alt, w, h, cls = '') => `<img class="${cls}" src="/v3/d16-${file}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
const orCall = `<p class="d16-orcall">or call <a href="${TEL}"><img src="/v3/btn-phone.svg" alt="" width="16" height="16">(866) 681-7778</a></p>`;

// ---------- Long-Term Care Insurance ----------
// 02 · Hero (1015:2999): copy left, photo with two chips right.
export const ltcHero = o => `<section class="d16-lhero" id="hero"><div class="frame d16-lhero-in">
  <div class="d16-lhero-copy">
    ${crumbs(o.crumbs, true)}
    <h1 class="serif d16-lhero-h1">${esc(o.h1)}</h1>
    <p class="d16-lhero-sub">${esc(o.sub)}</p>
    <div class="d16-lhero-cta">${btn('Request Care')}${orCall}</div>
    <p class="d16-lhero-micro">${esc(o.micro)}</p>
  </div>
  <div class="d16-lhero-media">
    <i class="d16-ring" aria-hidden="true"></i><i class="d16-dot" aria-hidden="true"></i>
    <div class="d16-frame-photo">${pic('ltc-hero', 'A member of the Care Team reviewing a policy with a client at home', 440, 520)}</div>
    <p class="d16-chip d16-chip--a">${bi('coverage', 28)}<span>Benefits reviewed with you</span></p>
    <p class="d16-chip d16-chip--b">${bi('claims', 28)}<span>Paperwork prepared for your insurer</span></p>
  </div>
</div></section>`;

// 03 · How it works (1015:3045): copy left, Activities of Daily Living panel right.
const ADL = [['personal-care', 'Bathing'], ['dressing', 'Dressing'], ['meals', 'Eating'], ['toileting', 'Toileting'], ['mobility', 'Transferring'], ['continence', 'Continence']];
export const ltcHow = o => `<section class="d16-how" id="how-it-works"><div class="frame d16-how-in">
  <div class="d16-how-copy">${eyebrow(o.eyebrow)}<h2 class="serif np-h2">${esc(o.h2)}</h2><p class="np-lead">${esc(o.lead)}</p></div>
  <div class="d16-adl">
    <div class="d16-adl-head"><p class="d16-over">Activities of Daily Living</p><p class="d16-adl-count"><span aria-hidden="true"><i class="on"></i><i class="on"></i><i></i><i></i><i></i><i></i></span>At least 2 of 6</p></div>
    <ul class="d16-adl-grid">${ADL.map(([k, t]) => `<li>${bi(k, 40)}<span>${t}</span></li>`).join('')}</ul>
    <div class="d16-adl-wide">${bi('memory-care', 40)}<p><b>Severe cognitive impairment</b><span>Including Alzheimer’s disease or dementia, when supervision is needed to stay safe.</span></p></div>
  </div>
</div></section>`;

// 04 · How we help (1015:3109): photo with the paperwork card left, four-step timeline right, body under a hairline.
export const ltcHelp = o => `<section class="d16-help dk" id="how-we-help"><div class="frame d16-help-in">
  <div class="d16-help-top">
    <div class="d16-help-media">
      <div class="d16-frame-photo d16-frame-photo--line">${pic('ltc-help', 'A Caregiver going over the weekly care schedule with a client at the kitchen table', 480, 600)}</div>
      <div class="d16-paper"><p class="d16-over">Prepared for your insurer</p><ul><li>Itemized invoices</li><li>Timesheets</li><li>Care notes</li></ul></div>
    </div>
    <div class="d16-help-copy">
      ${eyebrow(o.eyebrow)}<h2 class="serif np-h2">${esc(o.h2)}</h2>
      <ol class="d16-steps">${o.steps.map(([k, t, d], i) => `<li>${tile(k, '', 26)}<div><p class="d16-step-n">Step ${i + 1}</p><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ol>
    </div>
  </div>
  <div class="np-body2">${o.body.map(p => `<p>${esc(p)}</p>`).join('')}</div>
</div></section>`;

// ---------- About Us ----------
// 05 · Stats bar (1016:2866): dark, orange figures.
export const statsBar = items => `<section class="d16-stats dk" id="numbers"><div class="frame"><ul class="d16-stats-in">${items.map(([n, l]) => `<li><p class="serif d16-stats-n">${esc(n)}</p><p class="d16-stats-l">${esc(l)}</p></li>`).join('')}</ul></div></section>`;

// 06 · Our values (1016:2882): photo left, six values with brand icons right.
export const values = o => `<section class="d16-values" id="values"><div class="frame d16-values-in">
  <div class="d16-values-l">${eyebrow(o.eyebrow)}<h2 class="serif np-h2">${esc(o.h2)}</h2><div class="d16-frame-photo d16-frame-photo--peach">${pic('about-values', 'A Caregiver and a client looking through a photo album on the sofa', 464, 589)}</div></div>
  <ul class="d16-values-list">${o.items.map(([k, t, d]) => `<li>${tile(k, 'd16-tile--white', 30)}<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ul>
</div></section>`;

// 07 · Our team (1016:2945): dark, header with the group photo, one card per member.
export const team = o => `<section class="d16-team dk" id="team"><div class="frame d16-team-in">
  <div class="d16-team-head">
    <div class="d16-team-copy">${pill(o.eyebrow)}<h2 class="serif np-h2">${esc(o.h2)}</h2><p class="np-lead">${esc(o.lead)}</p></div>
    <figure class="d16-team-photo"><img src="/v3/10-team-photo.webp" alt="The 24 Hour Caregivers team standing together in a kitchen" width="736" height="420" loading="lazy" decoding="async"></figure>
  </div>
  <ul class="d16-team-grid">${o.members.map(([name, role, file]) => `<li class="d16-member">${file ? pic(file, name, 212, 233, 'd16-member-ph') : `<span class="d16-member-ph d16-member-ph--init serif" aria-hidden="true">${esc(name[0])}</span>`}<h3>${esc(name)}</h3><p>${esc(role)}</p></li>`).join('')}</ul>
</div></section>`;

// 08 · Licensed and accredited (1016:2964): split header, three credential cards.
export const licensed = o => `<section class="d16-lic" id="licensed"><div class="frame d16-lic-in">
  <header class="d16-lic-head"><div>${eyebrow(o.eyebrow)}<h2 class="serif np-h2">${esc(o.h2)}</h2></div><div class="d16-lic-side"><p class="np-lead">${esc(o.lead)}</p>${btn('Request Care')}</div></header>
  <ul class="d16-lic-grid">${o.cards.map(([k, over, t, badge, cap], i) => `<li class="d16-cred${i ? '' : ' d16-cred--main'}">${tile(k, 'd16-tile--white d16-tile--lg', 34)}<p class="d16-over">${esc(over)}</p><h3 class="serif">${esc(t)}</h3><p class="d16-cred-badge">${esc(badge)}</p><p class="d16-cred-cap">${esc(cap)}</p></li>`).join('')}</ul>
</div></section>`;

// ---------- Our Caregivers ----------
// 05 · Reliable home care (1017:3016): copy with a 2x2 feature grid left, photo right.
export const reliable = o => `<section class="d16-rel" id="reliable"><div class="frame d16-rel-in">
  <div class="d16-rel-copy">${eyebrow(o.eyebrow)}<h2 class="serif np-h2">${esc(o.h2)}</h2><p class="np-lead">${esc(o.lead)}</p>
    <ul class="d16-rel-grid">${o.items.map(([k, t]) => `<li>${tile(k, 'd16-tile--sm', 24)}<span>${esc(t)}</span></li>`).join('')}</ul>
    ${btn('Request Care')}</div>
  <div class="d16-rel-media"><i class="d16-ring" aria-hidden="true"></i><div class="d16-frame-photo d16-frame-photo--peach">${pic('oc-door', 'A client greeting his Caregiver at the front door', 496, 604)}</div></div>
</div></section>`;

// 06 · Training (1017:3067): copy and the stats panel on top, three topic cards below.
export const training = o => `<section class="d16-train" id="training"><div class="frame d16-train-in">
  <div class="d16-train-top">
    <div class="d16-train-copy">${eyebrow(o.eyebrow)}<h2 class="serif np-h2">${esc(o.h2)}</h2><p class="np-lead">${esc(o.lead)}</p></div>
    <ul class="d16-train-stats">${o.stats.map(([n, l]) => `<li><span class="serif">${esc(n)}</span><b>${esc(l)}</b></li>`).join('')}</ul>
  </div>
  <ul class="d16-train-grid">${o.topics.map(([k, t, d]) => `<li>${tile(k, 'd16-tile--white', 30)}<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}</ul>
</div></section>`;
