// Why Us final CTA: four-step mini form (choices advance on tap, last step collects contact details).
(() => {
  const form = document.querySelector('[data-why13]'); if (!form) return;
  const panes = [...form.querySelectorAll('[data-why13-pane]')], n = form.querySelector('[data-why13-n]');
  const bar = form.querySelector('.why13-bar'), back = form.querySelector('[data-why13-back]'), err = form.querySelector('.why13-err');
  const done = document.querySelector('[data-why13-done]');
  let step = 1;
  const show = (to, focus) => {
    step = to;
    panes.forEach(p => { const on = +p.dataset.why13Pane === to; p.hidden = !on; p.classList.toggle('is-on', on); });
    n.textContent = to; bar.setAttribute('aria-valuenow', to); bar.setAttribute('aria-label', `Step ${to} of 4`);
    bar.firstElementChild.style.width = to * 25 + '%'; back.hidden = to === 1;
    if (focus) { const t = panes[to - 1].querySelector('.why13-choice--on, .why13-choice, input'); t && t.focus({ preventScroll: true }); }
  };
  form.addEventListener('click', e => {
    const c = e.target.closest('.why13-choice'); if (!c) return;
    e.preventDefault();
    c.parentElement.querySelectorAll('.why13-choice').forEach(x => { x.classList.toggle('why13-choice--on', x === c); x.setAttribute('aria-pressed', String(x === c)); });
    show(Math.min(step + 1, 4), true);
  });
  form.addEventListener('keydown', e => { if (e.key === ' ' && e.target.closest('.why13-choice')) { e.preventDefault(); e.target.click(); } });
  back.addEventListener('click', () => show(step - 1, true));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = form.elements, bad = [f.name, f.phone, f.zip].filter(i => {
      const v = i.value.trim(), ok = i === f.phone ? v.replace(/\D/g, '').length >= 10 : i === f.zip ? /^\d{5}$/.test(v) : v.length > 1;
      i.setAttribute('aria-invalid', String(!ok)); return !ok;
    });
    err.hidden = !bad.length; if (bad.length) return bad[0].focus();
    form.hidden = true; done.hidden = false; done.focus({ preventScroll: true });
  });
})();
