// New pages (2026-12-09): accordions (any number per page) and the FAQ category chips.
(() => {
  const accs = document.querySelectorAll('[data-np-acc]');
  accs.forEach(root => root.addEventListener('click', e => {
    const b = e.target.closest('.s15-btn'); if (!b || !root.contains(b)) return;
    const item = b.closest('.s15-item'), open = !item.classList.contains('is-open');
    root.querySelectorAll('.s15-item.is-open').forEach(i => { if (i !== item) { i.classList.remove('is-open'); const x = i.querySelector('.s15-btn'); x && x.setAttribute('aria-expanded', 'false'); } });
    item.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open));
  }));
  const chips = [...document.querySelectorAll('.np-chip')]; if (!chips.length) return;
  const secs = chips.map(c => document.querySelector(c.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) chips.forEach(c => c.classList.toggle('is-on', c.getAttribute('href') === '#' + en.target.id)); }), { rootMargin: '-30% 0px -60% 0px' });
  secs.forEach(s => io.observe(s));
})();
