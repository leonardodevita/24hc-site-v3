// Mega menu: each top item opens its own subsection; the burger opens the whole panel. Opens on hover, focus or click of a nav item with a chevron. Esc and outside click close it.
(() => {
  const header = document.querySelector('.s02'); if (!header) return;
  const panel = header.querySelector('.s02-mega'), scrim = document.querySelector('.s02-scrim');
  const triggers = [...header.querySelectorAll('[data-mega]')];
  const burger = header.querySelector('.s02-burger');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let active = null, timer;
  const open = t => {
    clearTimeout(timer);
    if (active === t) return;
    active = t;
    triggers.forEach(x => x.setAttribute('aria-expanded', String(x === t)));
    burger.setAttribute('aria-expanded', String(t === burger)); burger.setAttribute('aria-label', t === burger ? 'Close menu' : 'Open menu');
    // a top item shows only its own subsection, as a dropdown under it; the burger shows the whole panel
    const view = t.dataset.mega;
    if (view) { let x = 0; for (let el = t; el && el !== header; el = el.offsetParent) x += el.offsetLeft; panel.dataset.view = view; panel.style.setProperty('--mx', x + 'px'); }
    else { delete panel.dataset.view; }
    panel.hidden = false; panel.offsetHeight;
    panel.classList.add('is-open'); scrim.classList.add('is-open');
  };
  const close = focusBack => {
    clearTimeout(timer);
    if (!active) return;
    const t = active; active = null;
    triggers.forEach(x => x.setAttribute('aria-expanded', 'false'));
    burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu');
    panel.classList.remove('is-open'); scrim.classList.remove('is-open');
    timer = setTimeout(() => { if (!active) panel.hidden = true; }, 200);
    if (focusBack) t.focus();
  };
  const later = () => { clearTimeout(timer); timer = setTimeout(() => close(), 160); };
  triggers.forEach(t => {
    t.addEventListener('pointerenter', () => fine.matches && open(t));
    t.addEventListener('focus', () => open(t));
    t.addEventListener('click', e => { e.preventDefault(); active === t && !fine.matches ? close() : open(t); });
  });
  burger.addEventListener('click', () => active === burger ? close() : open(burger));
  header.querySelectorAll('.s02-item:not([data-mega])').forEach(i => i.addEventListener('pointerenter', () => fine.matches && later()));
  [header.querySelector('.s02-bar'), panel].forEach(el => {
    el.addEventListener('pointerleave', () => fine.matches && later());
    el.addEventListener('pointerenter', () => active && clearTimeout(timer));
  });
  header.addEventListener('focusout', e => { if (!header.contains(e.relatedTarget)) later(); });
  document.addEventListener('keydown', e => e.key === 'Escape' && close(true));
  document.addEventListener('pointerdown', e => { if (active && !header.querySelector('.s02-bar').contains(e.target) && !panel.contains(e.target)) close(); });
  panel.addEventListener('click', e => e.target.closest('a') && close());
})();
