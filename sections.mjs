import { PHONE, TEL, LIVE, SVC, svcOf, svcUrl, esc, hx, rich, slug, S, stars, ic, img, btn, a, eyebrow, sentence, g, gl, v, all, tag, kids, sub, head, href } from './lib.mjs';

const sec = (c, id, inner) => `<section class="sec ${c}"${id ? ` id="${id}"` : ''}><div class="wrap">${inner}</div></section>`;
const li = (items, c = 'checks') => `<ul class="${c}">${items.map(x => `<li>${S.check}<span>${rich(x)}</span></li>`).join('')}</ul>`;
const mdLink = t => { const m = t.match(/^\[(.+)\]\((.+)\)$/); return m ? [m[1], m[2]] : [t, '#']; };
const person = t => { const [n, ...r] = t.replace(/\s*★+/, '').split(', '); return [n, r.join(', ')]; };
const btns = (s, kinds = []) => all(s, 'btn').map((b, i) => btn(b, kinds[i])).join('');
const orCall = s => all(s, 'p').filter(p => /^or call|^You can also/.test(p)).map((p, i) => `<p class="${i ? 'fine' : 'orcall'}">${rich(p)}</p>`).join('');

export function ratings(arg, c = '') {
  return `<div class="ratings ${c}">${arg.split('|').map(x => x.trim()).map(x => /Yelp/.test(x) ? `<span>${stars()}<b>4.9</b><img src="/img/yelp.png" alt="Yelp" height="22"></span>` : /Google/.test(x) ? `<span>${stars()}<b>4.9</b><img src="/img/google.png" alt="Google" height="22"></span>` : `<span><img src="/img/bbb.png" alt="${esc(x)}" height="30"></span>`).join('')}</div>`;
}
const quote = (q, who, c = '') => { const [n, l] = who; return `<figure class="quote ${c}">${stars()}<blockquote>${esc(q)}</blockquote><figcaption><i>${esc(n[0])}</i><span><b>${esc(n)}</b>${esc(l)}</span></figcaption></figure>`; };

// ---------- HOME HERO
export function heroHome(s, tsec) {
  const t = gl(tsec, 'Testimonial Cards'), hq = gl(s, 'Hero Image Cards')[0];
  const ph = (n, alt) => `<div class="m-photo">${img(n + '-s', alt)}</div>`;
  const A = [ph('embrace', ''), quote(hq.v, hq.c[0].v.split(' · ')), ph('walk', ''), quote(t[1].v, person(t[1].c[0].v))].join('');
  const B = [ph('laugh', ''), quote(t[2].v, person(t[2].c[0].v)), ph('client', ''), ph('reading', '')].join('');
  return `<section class="hero"><div class="wrap hero-grid"><div class="hero-copy" data-rv>${eyebrow(s.eyebrow, 'eyebrow--line')}<h1>${hx(s.title)}</h1><p class="lead">${rich(v(s, 'Subhead'))}</p><div class="btns">${btns(s, ['primary', 'secondary'])}</div>${ratings(g(s, 'Ratings Bar').arg)}</div>
<div class="marquee"><div class="track up"><div>${A}</div><div aria-hidden="true">${A}</div></div><div class="track down"><div>${B}</div><div aria-hidden="true">${B}</div></div></div></div></section>`;
}

// ---------- NO COMMITMENT
export function noCommit(s) {
  const b = gl(s, '').map(x => sentence(x.v));
  return sec('sec--cream', 'no-commitment', `<div class="nc" data-rv><div class="nc-copy">${eyebrow(s.eyebrow, 'eyebrow--line')}<h2>${hx(s.title)}</h2><p class="lead">${rich(v(s, 'Body'))}</p><div class="btns">${btns(s)}</div></div>
<div class="nc-panel"><p class="nc-big"><b data-count="24">24</b><span>hours’ notice</span></p>${b.length ? li(b, 'checks checks--card') : `<p class="nc-note">${S.check} No long-term contract</p>`}</div></div>`);
}

// ---------- STATS
const stat = it => { const m = it.v.match(/^([\d,.\/]+)\s*(.*)$/); return `<div class="stat" data-rv><p class="stat-n">${m ? `<b>${m[1]}</b>${m[2] ? `<span>${esc(m[2])}</span>` : ''}` : esc(it.v)}</p><p class="stat-l">${esc(it.c[0].v)}</p></div>`; };
export function why(s) {
  const badges = gl(s, 'Badges').map((it, i) => `<li>${i ? `<i class="bchip">${ic('employee-badge')}</i>` : '<i class="bchip bchip--inc">Inc.</i>'}<span><b>${esc(it.v)}</b>${esc(it.c[0].v)}</span></li>`).join('');
  return sec('sec--navy', 'why', `<div class="why"><div data-rv>${eyebrow(s.eyebrow, 'eyebrow--line')}<h2>${hx(s.title)}</h2><ul class="badges">${badges}</ul><div class="btns">${btns(s)}</div></div><div class="stats">${gl(s, 'Credibility Bar').map(stat).join('')}</div></div>`);
}
export const statBar = s => sec('sec--navy sec--tight', '', `<div class="stats stats--row">${gl(s, 'Credibility Bar').map(stat).join('')}</div>`);

// ---------- SERVICE TABS
export function tabs(s) {
  const items = gl(s, 'Service Tabs').map(it => { const sv = svcOf(it.v); return { sv, name: it.v.replace('[Tab] ', ''), desc: kids(it).find(x => !x.c.length && !/^Header: /.test(x.v)).v, inc: it.c.find(x => x.v === 'INCLUDES').c.map(x => x.v) }; });
  return sec('sec--white', 'services', `${head(s, { c: 'head--center' })}<div class="tabs" data-rv><div class="tablist" role="tablist">${items.map((t, i) => `<button role="tab" aria-selected="${!i}" data-tab="${i}">${ic(t.sv[3])}<span>${esc(t.name)}</span></button>`).join('')}</div>
${items.map((t, i) => `<div class="tabpanel" role="tabpanel" data-panel="${i}"${i ? ' hidden' : ''}><div class="tp-copy"><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p><p class="over">Includes</p>${li(t.inc, 'checks checks--2')}<div class="btns">${btn('Request Care')}${btn('View Service', 'secondary', svcUrl(t.sv))}</div></div><div class="tp-media">${img(t.sv[4], t.name)}</div></div>`).join('')}</div>`);
}

// ---------- FEATURES
const FI = [[/Supervision|Around/, '24-hour'], [/Overnight|Night/, 'overnight'], [/Personal/, 'personal-care'], [/Mobility|Transfer|Reposition|Fall/, 'mobility'], [/Meal|Hydration/, 'meals'], [/Medication/, 'medication'], [/Housekeeping/, 'live-in'], [/Transport|Errand|Ride/, 'transport'], [/Routine|Memory|Wander|Cognitive/, 'memory-care'], [/Family|Communication|Update/, 'consultation'], [/Respite|Relief|Flexible|Schedul/, 'hourly'], [/Companion|Social|Comfort/, 'companionship'], [/Discharge|Recovery|Hospital|Follow/, 'post-hospital']];
const fIcon = t => (FI.find(([r]) => r.test(t)) || [0, 'care-plan'])[1];
export function featuresHome(s) {
  const [f, fam, rate, emp, any] = gl(s, 'Feature Cards');
  const chips = sub(f, 'Tags: ').split(', ').map(x => `<span>${esc(x)}</span>`).join('');
  return sec('sec--page', 'difference', `${head(s)}<div class="bento"><article class="b-main" data-rv><p class="pill pill--dark">${esc(tag(f))}</p><h3>${esc(f.v)}</h3><p>${esc(kids(f)[0].v)}</p><div class="chips">${chips}</div></article>
<article class="b-photo" data-rv>${img('team', 'Our Care Team')}<div><h3>${esc(fam.v)}</h3><p>${esc(kids(fam)[0].v)}</p>${a('Hear our story', '/#founder', 'link link--light')}</div></article>
<article class="b-card b-rate" data-rv>${stars()}<p class="b-num">${esc(rate.v)}</p><p>${esc(rate.c[0].v)}</p></article>
<article class="b-card" data-rv>${ic('employee-badge')}<h3>${esc(emp.v)}</h3><p>${esc(emp.c[0].v)}</p></article>
<article class="b-card b-lav" data-rv>${ic('24-hour')}<h3>${esc(any.v)}</h3><p>${esc(any.c[0].v)}</p></article></div>`);
}
export function features(s) {
  const cards = gl(s, 'Feature Cards').map(it => { const b = it.c.find(x => x.v.startsWith('[Button] ')); return b ? `<article class="fcard fcard--cta" data-rv><h3>${esc(it.v)}</h3><p>${esc(kids(it)[0].v)}</p>${btn(b.v.slice(9), 'primary')}</article>` : `<article class="fcard" data-rv>${ic(fIcon(it.v))}<h3>${esc(it.v)}</h3><p>${esc(it.c[0].v)}</p></article>`; }).join('');
  return sec('sec--page', 'about', `${head(s, { c: 'head--center' })}<div class="fgrid">${cards}</div>`);
}

// ---------- COMPARISON
export function compare(s) {
  const cards = gl(s, 'Comparison Cards').map(it => {
    const t = tag(it), k = kids(it), l = it.c.find(x => x.v.startsWith('[Link] '));
    const rows = k.slice(1).map(x => x.c.length ? `<p class="over">${esc(x.v)}</p>${li(x.c.map(y => y.v))}` : (m => `<p class="over">${esc(m[1])}</p><p class="row">${esc(m[2])}</p>`)(x.v.match(/^([^:]+): (.*)$/))).join('');
    return `<article class="ccard${t ? ' ccard--top' : ''}" data-rv>${t ? `<p class="pill pill--accent">${esc(t)}</p>` : ''}<h3>${esc(it.v)}</h3><p class="ccard-d">${esc(k[0].v)}</p>${rows}${l ? a(l.v.slice(7), href(l.v), 'link') : ''}</article>`;
  });
  const note = all(s, 'p').map(p => rich(p).replace('see 24-Hour Home Care.', 'see <a class="link" href="/services/24-hour-home-care">24-Hour Home Care</a>.')).join('<br>');
  return sec('sec--white', 'schedules', `${head(s, { c: 'head--center' })}<div class="cgrid cgrid--${cards.length}">${cards.join('')}</div>${note ? `<p class="note" data-rv>${note}</p>` : ''}`);
}

// ---------- CHECKLIST
export const checklist = (s, photo) => sec('sec--page', 'signs', `<div class="split"><div>${head(s)}<div class="btns" data-rv>${btns(s)}</div>${orCall(s)}</div><div class="clist" data-rv>${img(photo + '-s', '')}${li(gl(s, 'Checklist').map(x => x.v), 'checks checks--card')}</div></div>`);

// ---------- PROCESS
export function process(s) {
  const steps = gl(s, 'Process Steps').map((it, i) => `<li data-rv><i>${i + 1}</i><div><p class="pill pill--peach">${esc(tag(it))}</p><h3>${esc(it.v)}</h3><p>${rich(kids(it)[0].v)}</p></div></li>`).join('');
  const extra = all(s, 'p').filter(p => !/^or call|^You can also/.test(p)).map(p => `<p class="lead">${rich(p)}</p>`).join('');
  const vc = g(s, 'Video Card');
  return sec('sec--cream', 'process', `<div class="split split--top"><div class="sticky">${head(s)}<div data-rv>${extra}<div class="btns">${btns(s)}</div>${orCall(s)}</div>${vc ? `<a class="vcard" href="/#caregivers" data-rv><span class="vthumb">${img('video-s', '')}<i class="play play--sm">${S.play}</i></span><span>${esc(vc.arg)}</span></a>` : ''}</div><ol class="steps">${steps}</ol></div>`);
}

// ---------- CAREGIVERS (video)
export function caregivers(s) {
  const bd = g(s, 'Badge').arg.split(' · '), ov = all(s, 'p').slice(-2), icons = ['background-check', 'insurance', 'health-screening', 'training'];
  return sec('sec--navy', 'caregivers', `<div class="headrow">${head(s)}<div data-rv>${btn(all(s, 'btn')[0], 'inverse')}</div></div>
<div class="video" data-rv data-video>${img('video', 'A message from our Caregivers')}<div class="v-badge"><i>${S.shield}</i><span><b>${esc(sentence(bd[0]))}</b>${esc(sentence(bd[1]))}</span></div><button class="play" aria-label="Play video">${S.play}</button><p class="v-cap"><b>${esc(ov[0])}</b>${esc(ov[1])}</p></div>
<ul class="trust">${gl(s, '').map((x, i) => `<li data-rv><i>${ic(icons[i])}</i><span>${esc(x.v)}</span></li>`).join('')}</ul>`);
}

// ---------- TEAM
export const team = s => sec('sec--white', 'team', `${head(s, { c: 'head--center' })}<figure class="teamfig" data-rv>${img('team', 'Our Care Team')}<figcaption>${esc(v(s, 'Caption').replace(/;?\s*\[[^\]]*\]/g, ''))}</figcaption></figure><div class="btns btns--center" data-rv>${btns(s, ['secondary', 'primary'])}</div>`);

// ---------- MATCHING
export function matching(s) {
  const card = gl(s, 'Caregiver Profile Card')[0], c = card.c, tags = sub(card, 'Tags: ').split(', ').filter(x => x[0] !== '['), cp = c.find(x => x.v.startsWith('Compatibility')), [cl, cv] = cp.v.split(': ');
  return sec('sec--page', 'matching', `<div class="split"><div>${head(s, { noBody: 1 })}<div data-rv><p class="over">${esc(v(s, 'Body'))}</p><ol class="factors">${gl(s, '').map((x, i) => `<li><i>${i + 1}</i>${esc(x.v)}</li>`).join('')}</ol><div class="btns">${btns(s)}</div><p class="micro">${esc(v(s, 'Microcopy'))}</p></div></div>
<aside class="profile" data-rv>${img('woman-s', 'Caregiver')}<div class="profile-card"><p class="over">Caregiver profile</p><div class="chips chips--lav">${tags.map(t => `<span>${esc(t)}</span>`).join('')}</div><p class="compat"><span>${esc(cl)}</span><b>${esc(cv)}</b></p>${li(cp.c.map(x => x.v))}</div></aside></div>`);
}

// ---------- TESTIMONIALS
export function testimonials(s) {
  const t = gl(s, 'Testimonial Cards').map((it, i) => `<div data-rv>${quote(it.v, person(it.c[0].v), i ? '' : 'quote--feat')}</div>`).join('');
  return sec('sec--white', 'reviews', `${head(s, { c: 'head--center' })}<div class="qgrid">${t}</div><div class="qfoot" data-rv>${ratings(g(s, 'Ratings Bar').arg)}${btn(all(s, 'btn')[0], 'secondary')}</div>`);
}

// ---------- LONG-TERM CARE INSURANCE
export function ltc(s) {
  const names = g(s, 'Logo Carousel').arg.split(', '), b = gl(s, ''), icons = ['coverage', 'care-plan', 'claims', 'invoices'], l = all(s, 'link')[0];
  return sec('sec--cream', 'insurance', `<div class="split"><div>${head(s)}<div data-rv>${b.length ? `<p class="over">${esc(v(s, 'Header'))}</p><ul class="ilist">${b.map((x, i) => `<li>${ic(icons[i])}<span>${esc(x.v)}</span></li>`).join('')}</ul>` : ''}<div class="btns">${btns(s, ['secondary'])}${l ? a(l, href(l), 'link') : ''}</div><p class="micro">${esc(v(s, 'Microcopy'))}</p></div></div>
<div class="logos" data-rv><h3>${esc(v(s, 'H3') || 'We work with major long-term care insurers')}</h3><div>${names.map((n, i) => `<span><img src="/img/ins-${i}.png" alt="${esc(n)}" loading="lazy"></span>`).join('')}</div></div></div>`);
}

// ---------- FOUNDER
export const founder = s => sec('sec--page', 'founder', `<div class="founder" data-rv><div class="f-media" data-video><img src="/img/allen.webp" alt="${esc(g(s, 'Video').arg)}" loading="lazy"></div><div class="f-copy">${eyebrow(s.eyebrow)}<h2>${hx(s.title)}</h2><p class="lead">${esc(v(s, 'Subhead'))}</p><p class="sig"><b>${esc(g(s, 'Video').arg.split(', ')[0])}</b>${esc(g(s, 'Video').arg.split(', ')[1])}</p><div class="btns">${btns(s)}</div></div></div>`);

// ---------- FAQ
export const faq = s => sec('sec--white', 'faq', `<div class="split split--top"><div class="sticky">${head(s, { noBody: 1 })}<div class="still" data-rv><h3>${esc(v(s, 'H3'))}</h3><p>${esc(v(s, 'Body'))}</p>${btn(PHONE, 'phone', TEL)}</div></div>
<div class="acc" data-rv>${gl(s, 'Placeholder').map((q, i) => `<details${i ? '' : ' open'}><summary>${esc(q.v)}<i></i></summary><div><p class="ph">Answer to be added from the core FAQ set.</p></div></details>`).join('')}</div></div>`);

// ---------- BLOG + RELATED
export function blog(s, photos) {
  const cards = gl(s, 'Blog Article Previews').map((it, i) => { const [t, u] = mdLink(it.v), [cat, date] = it.c[0].v.replace('Category: ', '').split(' · '); return `<a class="post" href="${u}" target="_blank" rel="noopener" data-rv><span class="post-img">${img(photos[i] + '-s', '')}</span><span class="post-meta"><b>${esc(cat)}</b>${esc(date)}</span><h3>${esc(t)}</h3><p>${esc(it.c[1].v)}</p><span class="link">Read article ${S.right}</span></a>`; }).join('');
  const rel = gl(s, 'Related Services');
  return sec('sec--page', 'guides', `<div class="headrow">${head(s)}<div data-rv>${btn(all(s, 'btn')[0], 'secondary')}</div></div><div class="posts">${cards}</div>${rel.length ? `<div class="related" data-rv><p class="over">Related services</p><div>${rel.map(r => { const x = svcOf(r.v); return `<a href="${svcUrl(x)}">${ic(x[3])}<span>${esc(r.v)}</span>${S.right}</a>`; }).join('')}</div></div>` : ''}`);
}

// ---------- SERVICE AREAS
export function areas(s) {
  const list = gl(s, 'California Map').length ? gl(s, 'California Map') : gl(s, 'City Links'), b = all(s, 'btn')[0];
  return sec('sec--white', 'areas', `<div class="split"><div>${head(s)}<div class="cities" data-rv>${list.map(x => { const [t, u] = mdLink(x.v); return `<a href="${u}" target="_blank" rel="noopener">${S.pin}<span>${esc(t)}</span></a>`; }).join('')}</div>${b ? `<div class="btns" data-rv>${btn(b, 'secondary')}</div>` : ''}</div><div class="map" data-rv><img src="/img/map.webp" alt="Service Areas across California" loading="lazy"></div></div>`);
}

// ---------- FINAL CTA
export function finalCta(s) {
  const [call, form] = gl(s, 'Contact Cards');
  return sec('sec--cream', 'start', `${head(s, { c: 'head--center' })}<div class="paths"><a class="path" href="${TEL}" data-rv>${img('laugh', '')}<span><i class="pchip">${S.phone}</i><b>${esc(call.v)}</b><em>${esc(call.c[0].v)}</em><strong>${PHONE}</strong><u class="btn btn--inverse"><span>Call Now</span><i class="chip">${S.arrow}</i></u></span></a>
<a class="path" href="/care-request" data-rv>${img('embrace', '')}<span><i class="pchip">${S.check}</i><b>${esc(form.v)}</b><em>${esc(form.c[0].v)}</em><u class="btn btn--primary"><span>Request Care</span><i class="chip">${S.arrow}</i></u></span></a></div><p class="micro micro--center" data-rv>${esc(v(s, 'Microcopy'))}</p>`);
}

// ---------- SERVICE HERO + FORM
export function heroService(s, sv) {
  const i = s.n.findIndex(x => x.t === 'g' && x.label === 'FORM'), f = { n: s.n.slice(i) }, fields = gl(f, 'Form Fields'), who = fields.find(x => x.c.length);
  return `<section class="hero hero--svc"><div class="wrap hero-grid"><div class="hero-copy" data-rv><p class="crumbs"><a href="/">Home</a><span>/</span><a href="/services">Services</a><span>/</span>${esc(sv[2])}</p><h1>${hx(s.title)}</h1><p class="lead"><b>${esc(v(s, 'Subhead'))}</b></p><p class="lead">${esc(v(s, 'Body'))}</p>${li(gl(s, '').map(x => sentence(x.v)), 'checks checks--row')}<div class="sh-photo">${img(sv[4], sv[2], '', 1)}</div></div>
<div class="formwrap" data-rv><form class="form" id="callback" novalidate><h2>${esc(v(f, 'Header'))}</h2><p>${esc(v(f, 'Subhead'))}</p>
<div class="frow"><label>${esc(fields[0].v)}<input name="zip" inputmode="numeric" autocomplete="postal-code" maxlength="5" required pattern="\\d{5}"></label><label>${esc(who.v)}<select name="who" required><option value="" selected disabled>Select</option>${who.c.map(o => `<option>${esc(o.v)}</option>`).join('')}</select></label></div>
<label>${esc(fields[2].v)}<input name="phone" type="tel" autocomplete="tel" required></label><label>${esc(fields[3].v)}<textarea name="more" rows="3"></textarea></label>
<button class="btn btn--primary" type="submit"><span>${esc(v(f, 'CTA'))}</span><i class="chip">${S.arrow}</i></button><p class="micro">${esc(v(f, 'Microcopy'))}</p>
<div class="form-ok" hidden><i>${S.check}</i><h3>${esc(v(f, 'Form Submit Message'))}</h3><p class="micro">${esc(v(f, 'Form Submit Microcopy'))}</p></div></form></div></div></section>${statBar(s)}`;
}

// ---------- SERVICES HUB HERO
export function heroHub(s) {
  const f = gl(s, 'Featured Service Card')[0], k = kids(f), fb = f.c.find(x => x.v.startsWith('[Button] ')).v.slice(9), oc = f.c.find(x => x.v.startsWith('or call'));
  const cards = gl(s, 'Service Cards').map(it => { const x = svcOf(it.v), b = it.c.find(c => c.v.startsWith('[Button] ')); return x ? `<a class="scard" href="${svcUrl(x)}" data-rv><span class="scard-img">${img(x[4] + '-s', '')}</span>${ic(x[3])}<h3>${esc(it.v)}</h3><p>${esc(it.c[0].v)}</p><span class="link">Learn more ${S.right}</span></a>` : `<article class="scard scard--cta" data-rv><h3>${esc(it.v)}</h3><p>${esc(it.c[0].v)}</p>${btn(b.v.slice(9))}<p class="orcall">${rich(it.c[it.c.length - 1].v)}</p></article>`; }).join('');
  return `<section class="hero hero--hub"><div class="wrap"><div class="head head--center" data-rv><p class="crumbs"><a href="/">Home</a><span>/</span>Services</p><h1>${hx(s.title)}</h1><p class="lead">${esc(v(s, 'Subhead'))}</p></div>
<article class="feat" data-rv><div class="feat-img">${img('kitchen', '24-Hour Home Care')}</div><div class="feat-copy"><p class="pill pill--accent">${esc(tag(f))}</p><h2>${hx(f.v)}</h2><p>${esc(k[0].v)}</p>${li(k[0].c.map(x => x.v))}<div class="btns">${btn(fb, 'primary')}</div><p class="orcall">${rich(oc.v)}</p></div></article>
<div class="sgrid">${cards}</div></div></section>`;
}
