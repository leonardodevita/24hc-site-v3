// Renderers for the pages built from the Figma V3 frames (Why Us, Careers, Location, Blog).
import { PHONE, TEL, LIVE, esc, hx, rich, S, stars, ic, img, btn, a, eyebrow, g, gl, v, all, kids, head, href } from './lib.mjs';
import { ratings } from './sections.mjs';

const id = s => (g(s, 'Id') || {}).arg || '';
const sec = (c, s, inner) => `<section class="sec ${c}"${id(s) ? ` id="${id(s)}"` : ''}><div class="wrap">${inner}</div></section>`;
const li = (items, c = 'checks') => `<ul class="${c}">${items.map(x => `<li>${S.check}<span>${rich(x)}</span></li>`).join('')}</ul>`;
const child = (it, p) => { const c = it.c.find(x => x.v.startsWith(p)); return c ? c.v.slice(p.length) : ''; };
const text = it => it.c.filter(x => !/^\[\w+\] /.test(x.v) && !/^(Placeholder|Options): /.test(x.v));
const btns = (s, kinds = []) => all(s, 'btn').map((b, i) => btn(b, kinds[i])).join('');
const paras = s => s.n.filter(x => x.t === 'p' || x.t === 'Body').map(x => /^or call/i.test(x.v) ? `<p class="orcall">${rich(x.v)}</p>` : `<p class="lead">${rich(x.v)}</p>`).join('');
const row = s => { const b = btns(s, ['primary', 'secondary']); return b ? `<div class="btns" data-rv>${b}</div>` : ''; };
const crumbs = c => `<p class="crumbs"><a href="/">Home</a>${c.map(([l, h]) => `<span>/</span>${h ? `<a href="${h}">${esc(l)}</a>` : esc(l)}`).join('')}</p>`;

function form(s) {
  const f = g(s, 'Form'), [fid, title] = f.arg.split(' | ');
  const fld = it => { const o = child(it, 'Options: '), p = child(it, 'Placeholder: '); return `<label>${esc(it.v)}${o ? `<select required><option value="" selected disabled>Select one</option>${o.split(', ').map(x => `<option>${esc(x)}</option>`).join('')}</select>` : `<input required placeholder="${esc(p)}"${/phone/i.test(it.v) ? ' type="tel"' : ''}>`}</label>`; };
  return `<form class="form" data-simple id="${fid}"><h2>${esc(title)}</h2>${v(s, 'Header') ? `<p>${esc(v(s, 'Header'))}</p>` : ''}${f.list.map(fld).join('')}<button class="btn btn--primary" type="submit"><span>${esc(v(s, 'CTA'))}</span><i class="chip">${S.arrow}</i></button><p class="micro">${esc(v(s, 'Microcopy'))}</p><div class="form-ok" hidden><i>${S.check}</i><h3>${esc(v(s, 'Form Submit Message'))}</h3></div></form>`;
}

const R = {
  Hero(s, c) {
    const ph = g(s, 'Hero').arg, facts = gl(s, 'Facts'), chips = gl(s, 'Chips'), rb = g(s, 'Ratings Bar'), sr = g(s, 'Search'), meta = all(s, 'Microcopy');
    const copy = `${crumbs(c.crumbs)}${eyebrow(s.eyebrow, ph ? 'eyebrow--line' : '')}<h1>${hx(s.title)}</h1><p class="lead">${rich(v(s, 'Subhead'))}</p>${meta.map(m => `<p class="meta">${esc(m)}</p>`).join('')}${btns(s) ? `<div class="btns">${btns(s, ['primary', 'secondary'])}</div>` : ''}${sr ? `<label class="search">${S.right}<input type="search" placeholder="${esc(sr.arg)}" aria-label="Search articles"></label>` : ''}${chips.length ? li(chips.map(x => x.v), 'checks checks--row') : ''}${rb ? ratings(rb.arg) : ''}`;
    const fx = facts.length ? `<ul class="facts">${facts.map(f => `<li><b>${esc(f.v)}</b>${f.c.map(x => `<span>${esc(x.v)}</span>`).join('')}</li>`).join('')}</ul>` : '';
    return ph ? `<section class="hero hero--pg"><div class="wrap hero-grid"><div class="hero-copy" data-rv>${copy}</div><div class="hp-media" data-rv>${img(ph, '', '', 1)}${fx}</div></div></section>` : `<section class="hero hero--hub hero--center"><div class="wrap"><div class="head head--center" data-rv>${copy}</div></div></section>`;
  },
  Stats(s) {
    const st = gl(s, 'Stats').map(it => { const m = it.v.match(/^([\d,.\/]+)\s*(.*)$/); return `<div class="stat" data-rv><p class="stat-n">${m ? `<b>${m[1]}</b>${m[2] ? `<span>${esc(m[2])}</span>` : ''}` : esc(it.v)}</p><p class="stat-l">${it.c.map(x => esc(x.v)).join(' · ')}</p></div>`; }).join('');
    return sec('sec--navy' + (s.title ? '' : ' sec--tight'), s, `${s.title ? head(s, { c: 'head--center' }) : ''}<div class="stats stats--row stats--${gl(s, 'Stats').length}">${st}</div>${s.title && btns(s) ? `<div class="btns btns--center" data-rv>${btns(s, ['inverse'])}</div>` : ''}`);
  },
  Cards(s) {
    const list = gl(s, 'Cards'), dark = g(s, 'Cards').arg === 'dark';
    const cards = list.map(it => { const icn = child(it, '[Icon] '), l = child(it, '[Link] '), t = text(it), inner = `${icn ? ic(icn) : ''}<h3>${esc(it.v)}</h3>${t.map(x => `<p>${esc(x.v)}</p>${x.c.length ? li(x.c.map(y => y.v)) : ''}`).join('')}`; return l ? `<a class="fcard" href="${href(l)}" data-rv>${inner}<span class="link">${esc(l)} ${S.right}</span></a>` : `<article class="fcard${icn ? '' : ' fcard--q'}" data-rv>${inner}</article>`; }).join('');
    return sec(dark ? 'sec--cream' : 'sec--page', s, `${head(s, { c: 'head--center' })}<div class="fgrid fgrid--${list.length % 3 ? 4 : 3}">${cards}</div>${all(s, 'p').length ? `<div class="after" data-rv>${paras(s)}</div>` : ''}${btns(s) ? `<div class="btns btns--center" data-rv>${btns(s, ['primary', 'secondary'])}</div>` : ''}`);
  },
  Split(s) {
    const ph = g(s, 'Split').arg, card = g(s, 'Card'), fac = gl(s, 'Factors'), chk = gl(s, 'Checks'), chips = gl(s, 'Chips'), q = g(s, 'Quote');
    const side = g(s, 'Form') ? form(s) : `${ph ? img(ph + (card ? '-s' : ''), '') : ''}${card ? `<div class="profile-card${ph ? '' : ' profile-card--solo'}">${card.arg ? `<h3>${esc(card.arg)}</h3>` : ''}${card.list.map(x => x.c.length ? `<p class="compat"><span>${esc(x.v)}</span><b>${esc(x.c[0].v)}</b></p>` : `<p>${S.check}${esc(x.v)}</p>`).join('')}</div>` : ''}${q ? `<figure class="quote quote--feat">${stars()}<blockquote>${esc(q.list[0].v)}</blockquote><figcaption><i>${S.check}</i><span><b>${esc(q.arg)}</b>${esc(q.list[0].c[0].v)}</span></figcaption></figure>` : ''}`;
    return sec('sec--white', s, `<div class="split"><div>${head(s, { noBody: 1 })}<div data-rv>${paras(s)}${fac.length ? `<ol class="factors">${fac.map((x, i) => `<li><i>${i + 1}</i>${esc(x.v)}</li>`).join('')}</ol>` : ''}${chk.length ? li(chk.map(x => x.v), 'checks checks--card') : ''}${chips.length ? `<div class="chips chips--lav">${chips.map(x => `<span>${esc(x.v)}</span>`).join('')}</div>` : ''}<div class="btns">${btns(s, ['primary', 'secondary'])}</div></div></div><aside class="${g(s, 'Form') ? 'formwrap' : card && ph ? 'profile' : 'aside'}" data-rv>${side}</aside></div>`);
  },
  People: s => sec('sec--page', s, `${head(s, { c: 'head--center' })}<div class="people">${gl(s, 'People').map(p => `<article data-rv>${img(child(p, '[Photo] ') + '-s', p.v)}<div><h3>${esc(p.v)}</h3><p class="over">${esc(text(p)[0].v)}</p><p>${esc(text(p)[1].v)}</p></div></article>`).join('')}</div>`),
  Table(s) {
    const t = g(s, 'Table'), [x, y] = t.arg.split(' | ');
    return sec('sec--page', s, `${head(s, { c: 'head--center' })}<div class="tbl" data-rv><div class="tbl-h"><span></span><b>${esc(x)}</b><span>${esc(y)}</span></div>${t.list.map(r => `<div><span>${esc(r.v)}</span><b>${S.check}${esc(r.c[0].v)}</b><span>${esc(r.c[1].v)}</span></div>`).join('')}</div><p class="fine fine--center" data-rv>${esc(v(s, 'Microcopy'))}</p><div class="btns btns--center" data-rv>${btns(s)}</div><div class="after">${paras(s)}</div>`);
  },
  Offices: s => sec('sec--white', s, `<div class="headrow">${head(s)}<div data-rv>${btn(all(s, 'btn')[0], 'secondary')}</div></div><div class="offices">${gl(s, 'Offices').map(o => `<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.c[0].v)}" target="_blank" rel="noopener" data-rv>${S.pin}<span><b>${esc(o.v)}</b>${esc(o.c[0].v)}</span></a>`).join('')}</div>`),
  Faq: s => sec('sec--white', s, `<div class="split split--top"><div class="sticky">${head(s, { noBody: 1 })}<div class="still" data-rv><h3>${esc(v(s, 'H3'))}</h3><p>${esc(v(s, 'Body'))}</p>${btn(PHONE, 'phone', TEL)}</div></div><div class="acc" data-rv>${gl(s, 'Faq').map((q, i) => `<details${i ? '' : ' open'}><summary>${esc(q.v)}<i></i></summary><div>${q.c[0] ? `<p>${esc(q.c[0].v)}</p>` : '<p class="ph">Answer to be added.</p>'}</div></details>`).join('')}</div></div>`),
  Band(s) {
    const e = g(s, 'Email'), dark = g(s, 'Band').arg === 'dark';
    return sec('sec--page sec--band', s, `<div class="band${dark ? ' band--dark' : ''}" data-rv><div><h2>${hx(s.title)}</h2>${paras(s)}</div>${e ? `<form class="sub" data-simple><input type="email" required placeholder="${esc(e.arg.split(' | ')[0])}" aria-label="Email"><button class="btn btn--primary"><span>${esc(e.arg.split(' | ')[1])}</span><i class="chip">${S.arrow}</i></button><p class="micro">${esc(v(s, 'Microcopy'))}</p><div class="form-ok" hidden><i>${S.check}</i><h3>Thank you. You’re subscribed.</h3></div></form>` : `<div class="btns">${btns(s)}</div>`}</div>`);
  },
  Notice: s => sec('sec--page sec--band', s, `<div class="notice" data-rv><i>!</i><div><h3>${esc(s.title)}</h3>${paras(s)}</div></div>`),
  Featured(s) {
    const f = gl(s, 'Featured')[0], t = text(f);
    return sec('sec--page sec--band', s, `<a class="feat" href="${href(all(s, 'btn')[0])}" data-rv><div class="feat-img">${img(g(s, 'Featured').arg, '')}</div><div class="feat-copy"><p class="pill pill--accent">${esc(s.eyebrow)}</p><p class="over">${esc(t[0].v)}</p><h2>${hx(f.v)}</h2><p>${esc(t[1].v)}</p><p class="meta">${esc(t[2].v)}</p><span class="link">${esc(all(s, 'btn')[0])} ${S.right}</span></div></a>`);
  },
  Posts(s, c) {
    const fl = gl(s, 'Filters'), ph = g(s, 'Posts').arg.split(' ');
    const cards = gl(s, 'Posts').map((p, i) => { const t = text(p), [cat, ...m] = t[0].v.split(' · '), u = child(p, '[Link] ') || LIVE + '/blog'; return `<a class="post" href="${u}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''} data-rv><span class="post-img">${img(ph[i % ph.length] + '-s', '')}</span><span class="post-meta"><b>${esc(cat)}</b>${esc(m.join(' · '))}</span><h3>${esc(p.v)}</h3><p>${esc(t[1].v)}</p><span class="link">Read article ${S.right}</span></a>`; }).join('');
    return sec('sec--white', s, `${s.title ? `<div class="headrow">${head(s)}<div data-rv>${all(s, 'link')[0] ? btn(all(s, 'link')[0], 'secondary') : `<span class="fine">${esc(v(s, 'Microcopy'))}</span>`}</div></div>` : ''}${fl.length ? `<div class="filters" data-rv>${fl.map((f, i) => `<button type="button"${i ? '' : ' class="on"'}>${esc(f.v)}</button>`).join('')}</div>` : ''}<div class="posts">${cards}</div>${btns(s) ? `<div class="btns btns--center" data-rv>${btns(s, ['secondary'])}</div><p class="fine fine--center">${esc(all(s, 'p')[0] || '')}</p>` : ''}`);
  },
  Article(s, c) {
    const body = c.body.map(b => { let h = `<h2 id="${b.title.toLowerCase().replace(/[^a-z]+/g, '-')}">${esc(b.title)}</h2>`; for (const x of b.n) h += x.t === 'p' ? `<p>${rich(x.v)}</p>` : x.t === 'g' && x.label === '' ? (x.list[0].c.length ? `<ol class="asteps">${x.list.map((o, i) => `<li><i>${i + 1}</i><span><b>${esc(o.v)}</b>${esc(o.c[0].v)}</span></li>`).join('')}</ol>` : `<ul class="abul">${x.list.map(o => `<li>${esc(o.v)}</li>`).join('')}</ul>`) : x.t === 'g' && x.label === 'Callout' ? `<div class="callout"><b>${esc(x.arg)}</b><p>${esc(x.list[0].v)}</p></div>` : x.t === 'g' && x.label === 'CTA' ? `<div class="acta"><p class="over">${esc(x.arg)}</p><h3>${esc(x.list[0].v)}</h3><p>${esc(x.list[0].c[0].v)}</p><div class="btns">${btn('Request Care')}${btn('Call ' + PHONE, 'phone')}</div></div>` : x.t === 'g' && x.label === 'Faq' ? `<div class="acc">${x.list.map((q, i) => `<details${i ? '' : ' open'}><summary>${esc(q.v)}<i></i></summary><div>${q.c[0] ? `<p>${esc(q.c[0].v)}</p>` : '<p class="ph">Answer to be added.</p>'}</div></details>`).join('')}</div>` : x.t === 'g' && x.label === 'Sources' ? `<ul class="abul abul--src">${x.list.map(o => `<li>${esc(o.v)}</li>`).join('')}</ul>` : x.t === 'g' && x.label === 'Photo' ? `<figure class="afig">${img(x.arg.split(' | ')[0], '')}<figcaption>${esc(x.arg.split(' | ')[1])}</figcaption></figure>` : ''; return h; }).join('');
    const au = g(s, 'Author'), sb = g(s, 'Sidebar');
    return `<section class="hero hero--hub hero--center"><div class="wrap"><div class="head head--center" data-rv>${crumbs(c.crumbs)}<p class="pill pill--peach">${esc(s.eyebrow)}</p><h1>${hx(s.title)}</h1><p class="lead">${esc(v(s, 'Subhead'))}</p>${all(s, 'Microcopy').map(m => `<p class="meta">${esc(m)}</p>`).join('')}</div><figure class="ahero" data-rv>${img(g(s, 'Article').arg, '', '', 1)}</figure></div></section>
<section class="sec sec--white"><div class="wrap art"><article data-rv><div class="takes"><p class="over">${esc(g(s, 'Takeaways').arg)}</p>${li(gl(s, 'Takeaways').map(x => x.v))}</div><p class="lead">${esc(v(s, 'Body'))}</p>${body}<div class="author"><i>24</i><div><p class="over">Written by</p><h3>${esc(au.arg)}</h3><p>${esc(au.list[0].v)}</p>${a('Meet our Care Team', '/#team')}</div></div></article>
<aside class="aside-s"><div class="toc"><p class="over">In this article</p>${c.body.map(b => `<a href="#${b.title.toLowerCase().replace(/[^a-z]+/g, '-')}">${esc(b.title)}</a>`).join('')}</div><div class="acta acta--side"><h3>${esc(sb.arg)}</h3><p>${esc(sb.list[0].v)}</p>${li(sb.list.slice(1).map(x => x.v))}<div class="btns">${btn('Request Care')}</div><p class="orcall">${rich('or call ' + PHONE)}</p></div></aside></div></section>`;
  },
};
export const render2 = (s, c) => { const k = Object.keys(R).find(k => g(s, k) && g(s, k).label === k); return k ? R[k](s, c) : null; };
