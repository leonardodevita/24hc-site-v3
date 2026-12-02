import { PHONE, TEL, LIVE, esc, rich, S, stars, btn, eyebrow, g, gl, v, all } from './lib.mjs';

const kv = (it, p) => { const c = it.c.find(x => x.v.startsWith(p + ': ')); return c ? c.v.slice(p.length + 2) : ''; };
function field(it) {
  if (it.v.startsWith('[Checkbox] ')) {
    const [t, ...links] = it.v.slice(11).split(' [Link] ').map(x => x.replace(/ ·$/, '').trim());
    return `<label class="consent"><input type="checkbox" name="sms"><span>${esc(t)} ${links.map(l => `<a href="${LIVE}/${/Privacy/.test(l) ? 'privacy-policy' : 'sms-terms'}" target="_blank" rel="noopener">${esc(l)}</a>`).join(' · ')}</span></label>`;
  }
  const l = it.v, ph = kv(it, 'Placeholder'), er = kv(it, 'Error');
  if (/Additional/.test(l)) return `<label class="fld">${esc(l)}<textarea name="notes" rows="4" placeholder="${esc(ph)}"></textarea></label>`;
  const t = /ZIP/.test(l) ? ['zip', 'text', 'inputmode="numeric" maxlength="5" autocomplete="postal-code"', 'Please enter a 5-digit ZIP code.'] : /Phone/.test(l) ? ['phone', 'tel', 'autocomplete="tel"', er] : /Email/.test(l) ? ['email', 'email', 'autocomplete="email"', er] : ['name', 'text', 'autocomplete="name"', er];
  return `<label class="fld">${esc(l)}<input name="${t[0]}" type="${t[1]}" ${t[2]} placeholder="${esc(ph)}" data-v="${t[0]}"><em class="err" hidden>${esc(t[3])}</em></label>`;
}
function step(s, i) {
  let h = '', auto = 0, n = 0;
  for (const x of s.n) {
    if (x.t === 'Subhead' || x.t === 'btn') continue;
    if (x.t === 'Microcopy') h += /press Enter/.test(x.v) ? '' : `<p class="hint">${rich(x.v)}</p>`;
    else if (x.t === 'link') h += `<button type="button" class="skiplink" data-next>${esc(x.v)} ${S.right}</button>`;
    else if (x.t === 'Body') h += `<p class="sooner">${esc(x.v)}</p>`;
    else if (x.t === 'phone') h += btn(x.v, 'phone', TEL);
    else if (x.t !== 'g') continue;
    else if (x.label === 'Single Select') { auto++; const subl = x.list.some(o => o.c.length); h += `<fieldset class="opts${subl ? ' opts--sub' : x.list.length < 3 ? ' opts--2' : ''}" data-req>${x.arg ? `<legend>${esc(x.arg)}</legend>` : ''}${x.list.map(o => `<label class="opt"><input type="radio" name="q${i}_${n}" value="${esc(o.v)}"><span><b>${esc(o.v)}</b>${o.c[0] ? `<em>${esc(o.c[0].v)}</em>` : ''}</span><i>${S.check}</i></label>`).join('')}</fieldset>`; n++; }
    else if (x.label === 'Multi Select') h += `<div class="mgroups" data-req-any>${x.list.map(c => `<div><p class="over">${esc(c.v)}</p><div class="mchips">${c.c.map(o => `<label class="mchip"><input type="checkbox" name="need" value="${esc(o.v)}"><span>${esc(o.v)}</span></label>`).join('')}</div></div>`).join('')}</div>`;
    else if (x.label === 'Form Fields') h += `<div class="flds">${x.list.map(field).join('')}</div>`;
    else if (x.label === 'Quick Add Chips') h += `<div class="quick"><p class="over">Quick add</p>${x.list.map(o => `<button type="button" data-add="${esc(o.v)}">+ ${esc(o.v)}</button>`).join('')}</div>`;
    else if (x.label === 'Care Manager Card') { const [who, q] = x.arg.split(': '); h = `<div class="mgr"><img src="/img/allen.webp" alt="" width="56" height="56"><p><b>${esc(who)}</b>${esc(q)}</p></div>` + h; }
    else if (x.label === 'Trust Bar') h += `<ul class="trustbar">${x.list.map(o => `<li>${S.shield}<span><b>${esc(o.v)}</b>${o.c[0] ? esc(o.c[0].v) : ''}</span></li>`).join('')}</ul>`;
    else if (x.label === '' && x.list[0].c.length) h += `<ol class="next">${x.list.map((o, k) => `<li><i>${k + 1}</i><span><b>${esc(o.v)}</b>${esc(o.c[0].v)}</span></li>`).join('')}</ol>`;
    else if (x.label === '') h += `<ul class="perks">${x.list.map(o => `<li>${S.check}${esc(o.v)}</li>`).join('')}</ul>`;
  }
  const start = all(s, 'btn')[0];
  const T = s.lvl === 1 ? 'h1' : 'h2';
  return `<section class="step" data-step="${i}"${auto === 1 && !g(s, 'Form Fields') ? ' data-auto' : ''}${i ? ' hidden' : ''}>${eyebrow(s.eyebrow)}<${T}>${esc(s.title)}</${T}>${v(s, 'Subhead') ? `<p class="lead">${esc(v(s, 'Subhead'))}</p>` : ''}${start ? `<div class="start"><button type="button" class="btn btn--primary" data-next><span>${esc(start)}</span><i class="chip">${S.arrow}</i></button><span class="hint">${esc(v(s, 'Microcopy'))}</span></div>` : ''}${h}</section>`;
}
export function carePage(secs) {
  const pre = secs[0], steps = secs.slice(1), top = g(pre, 'Top Bar').arg.split(' | '), navg = gl(steps[steps.length - 2], 'Form Navigation');
  return `<div class="cr"><aside class="cr-side"><a href="/" class="cr-logo"><img src="/img/logo-white.png" alt="24Hr Caregivers" width="180" height="46"></a>
<div class="cr-photo"><img src="/img/embrace.webp" alt=""></div><div class="cr-trust"><p class="cr-rate">${g(pre, 'Ratings Bar').arg.split('|').map(x => x.trim()).filter(Boolean).map(x => `<span>${stars()}<b>${esc(x.replace(/★+\s*/, ''))}</b></span>`).join('')}</p><p>${esc(v(pre, 'Body'))}</p></div></aside>
<div class="cr-main"><header class="cr-top"><a href="/" class="cr-back" aria-label="Back to home">${S.back}<span>Home</span></a><p><span>${esc(top[0])}</span><span>${rich(top[1])}</span></p></header>
<div class="cr-prog" aria-hidden="true"><i></i></div><p class="cr-count" aria-live="polite"></p>
<form class="cr-form" novalidate>${steps.map(step).join('')}
<div class="cr-nav" hidden><button type="button" class="btn btn--ghost" data-back>${S.back}<span>${esc(navg[0].v.slice(9))}</span></button><span class="hint">${esc(navg[2].v.replace('Microcopy: ', ''))}</span><button type="button" class="btn btn--primary" data-next><span>${esc(navg[1].v.slice(9))}</span><i class="chip">${S.arrow}</i></button></div></form></div></div>`;
}
