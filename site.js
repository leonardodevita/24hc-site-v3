(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // reveal on scroll, staggered between siblings
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, sib = $$(':scope > [data-rv]:not(.in)', el.parentElement);
    el.style.setProperty('--d', Math.min(Math.max(sib.indexOf(el), 0), 6) * 80 + 'ms');
    el.classList.add('in'); io.unobserve(el);
    $$('[data-count],.stat-n b', el).forEach(count);
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  $$('[data-rv]').forEach(el => io.observe(el));

  // count-up numbers
  function count(b) {
    if (calm || b.dataset.done) return; b.dataset.done = 1;
    const t = b.textContent, m = t.match(/^[\d,]+(\.\d+)?$/); if (!m) return;
    const end = parseFloat(t.replace(/,/g, '')), dec = m[1] ? 1 : 0, t0 = performance.now(), dur = 1100;
    const tick = n => { const p = Math.min((n - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3), val = end * e; b.textContent = dec ? val.toFixed(1) : Math.round(val).toLocaleString('en-US'); if (p < 1) requestAnimationFrame(tick); else b.textContent = t; };
    requestAnimationFrame(tick);
  }

  // nav
  const nav = $('#nav'), mbar = $('.mbar');
  if (nav) {
    const on = () => { nav.classList.toggle('scrolled', scrollY > 24); mbar && mbar.classList.toggle('show', scrollY > 520); };
    addEventListener('scroll', on, { passive: true }); on();
    const bg = $('.burger', nav), set = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
    bg.addEventListener('click', () => set(!nav.classList.contains('open')));
    $('#drawer').addEventListener('click', e => { if (e.target.closest('a') || e.target.id === 'drawer') set(false); });
    addEventListener('keydown', e => e.key === 'Escape' && set(false));
  }

  // tabs
  $$('.tabs').forEach(t => {
    const bs = $$('[role=tab]', t), ps = $$('[role=tabpanel]', t);
    const go = i => { bs.forEach((b, k) => b.setAttribute('aria-selected', k === i)); ps.forEach((p, k) => p.hidden = k !== i); bs[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: calm ? 'auto' : 'smooth' }); };
    bs.forEach((b, i) => { b.addEventListener('click', () => go(i)); b.addEventListener('keydown', e => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = (i + d + bs.length) % bs.length; go(n); bs[n].focus(); } }); });
  });

  // faq: one open at a time
  $$('.acc').forEach(a => a.addEventListener('toggle', e => { if (e.target.open) $$('details', a).forEach(d => d !== e.target && (d.open = false)); }, true));

  // video placeholders
  $$('[data-video]').forEach(v => v.addEventListener('click', () => { if ($('.vmsg', v)) return; const m = document.createElement('p'); m.className = 'vmsg'; m.textContent = 'Video placeholder. The final video will play here.'; v.appendChild(m); setTimeout(() => m.remove(), 2600); }));

  // helpers for forms
  const digits = s => s.replace(/\D/g, '');
  const fmtPhone = el => el.addEventListener('input', () => { const d = digits(el.value).slice(0, 10); el.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d; });
  const RULE = { zip: v => /^\d{5}$/.test(v), phone: v => digits(v).length === 10, email: v => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v), name: v => v.trim().length > 2 };
  const shake = el => !calm && el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 280 });
  $$('input[type=tel]').forEach(fmtPhone);

  // service page call-back form
  $$('form[data-simple]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); $('.form-ok', f).hidden = false; }));
  $$('.filters').forEach(w => w.addEventListener('click', e => { const b = e.target.closest('button'); if (b) $$('button', w).forEach(x => x.classList.toggle('on', x === b)); }));
  $$('form.form:not([data-simple])').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); let ok = true;
    [['zip', RULE.zip], ['who', v => v], ['phone', RULE.phone]].forEach(([n, r]) => { const el = f.elements[n], good = !!r(el.value); el.classList.toggle('bad', !good); if (!good && ok) { el.focus(); shake(el); } ok = ok && good; });
    if (ok) { $('.form-ok', f).hidden = false; }
  }));
  $$('a[href="#callback"]').forEach(a => a.addEventListener('click', () => setTimeout(() => $('#callback input')?.focus({ preventScroll: true }), 500)));

  // care request flow
  const f = $('.cr-form');
  if (f) {
    const steps = $$('.step', f), navb = $('.cr-nav', f), bar = $('.cr-prog i'), cnt = $('.cr-count'), last = steps.length - 1; let i = 0;
    const show = (n, back) => {
      steps[i].hidden = true; i = n; const s = steps[i]; s.hidden = false; s.classList.toggle('back', !!back);
      navb.hidden = i === 0 || i === last; bar.style.width = i / last * 100 + '%'; cnt.textContent = i && i < last ? `Step ${i} of ${last - 1}` : '';
      scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
      const el = $('.fld input,.fld textarea', s); if (el && innerWidth > 700) setTimeout(() => el.focus({ preventScroll: true }), 350);
    };
    const valid = () => {
      const s = steps[i]; let ok = true;
      $$('[data-req],[data-req-any]', s).forEach(g => { if (!$(':checked', g)) { ok = false; shake(g); } });
      $$('[data-v]', s).forEach(el => { const good = RULE[el.dataset.v](el.value); el.classList.toggle('bad', !good); el.nextElementSibling.hidden = good; if (!good && ok) el.focus(); ok = ok && good; });
      return ok;
    };
    const next = () => { if (i < last && valid()) show(i + 1); };
    f.addEventListener('click', e => { if (e.target.closest('[data-next]')) e.target.closest('.skiplink') ? show(i + 1) : next(); else if (e.target.closest('[data-back]')) show(i - 1, true); const q = e.target.closest('[data-add]'); if (q) { const ta = $('textarea', steps[i]), t = q.dataset.add; if (!ta.value.includes(t)) { ta.value = (ta.value.trim() ? ta.value.trim() + '. ' : '') + t; q.classList.add('on'); } } });
    f.addEventListener('change', e => { const s = e.target.closest('.step[data-auto]'); if (s && e.target.type === 'radio') setTimeout(next, 320); });
    f.addEventListener('input', e => { if (e.target.classList.contains('bad') && RULE[e.target.dataset.v](e.target.value)) { e.target.classList.remove('bad'); e.target.nextElementSibling.hidden = true; } });
    addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && !e.target.closest('a,button')) { e.preventDefault(); next(); } });
    f.addEventListener('submit', e => e.preventDefault());
  }
})();
