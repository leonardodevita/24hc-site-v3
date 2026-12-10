// Mega menu: each top item opens its own subsection; the burger opens the whole panel. Opens on hover, focus or click of a nav item with a chevron. Esc and outside click close it.
(() => {
  const header = document.querySelector('.s02'); if (!header) return;
  const panel = header.querySelector('.s02-mega'), scrim = document.querySelector('.s02-scrim');
  const triggers = [...header.querySelectorAll('[data-mega]')];
  const burger = header.querySelector('.s02-burger');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let active = null, timer, quiet = false;
  const open = t => {
    clearTimeout(timer);
    if (active === t) return;
    active = t;
    triggers.forEach(x => x.setAttribute('aria-expanded', String(x === t)));
    burger.setAttribute('aria-expanded', String(t === burger)); burger.setAttribute('aria-label', t === burger ? 'Close menu' : 'Open menu');
    // a top item shows only its own subsection, in the full-width panel; the burger shows the whole panel
    const view = t.dataset.mega;
    if (view) panel.dataset.view = view; else delete panel.dataset.view;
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
    if (focusBack) { quiet = true; t.focus(); quiet = false; } // the focus that Esc gives back must not reopen the panel
  };
  const later = () => { clearTimeout(timer); timer = setTimeout(() => close(), 160); };
  triggers.forEach(t => {
    t.addEventListener('pointerenter', () => fine.matches && open(t));
    t.addEventListener('focus', () => !quiet && open(t));
    t.addEventListener('click', e => {
      // With a mouse the panel is already open on hover, so a click on an item that has its own page goes there
      if (fine.matches && !t.getAttribute('href').includes('#')) return;
      e.preventDefault(); active === t && !fine.matches ? close() : open(t);
    });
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
  // Tablet and mobile drawer: section titles collapse and expand their list (Services starts open)
  const small = matchMedia('(max-width: 1023px)');
  const heads = [...panel.querySelectorAll('.s02-services > .s02-services-head .s02-over, .s02-group > .s02-over')];
  const sync = () => heads.forEach(h => { const box = h.closest('.s02-services, .s02-group');
    if (small.matches) { h.setAttribute('role', 'button'); h.tabIndex = 0; h.setAttribute('aria-expanded', String(box.classList.contains('is-exp'))); }
    else { h.removeAttribute('role'); h.removeAttribute('tabindex'); h.removeAttribute('aria-expanded'); } });
  heads.forEach(h => { const box = h.closest('.s02-services, .s02-group');
    const toggle = () => { if (!small.matches) return; const on = !box.classList.contains('is-exp'); heads.forEach(x => x.closest('.s02-services, .s02-group').classList.remove('is-exp')); box.classList.toggle('is-exp', on); sync(); };
    h.addEventListener('click', toggle);
    h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } }); });
  panel.querySelector('.s02-services').classList.add('is-exp'); sync(); small.addEventListener('change', sync);
})();
