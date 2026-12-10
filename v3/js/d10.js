// Figma sync 2026-12-10, small behaviours.
(() => {
  // Decor circles only animate while their section is on screen
  const decos = document.querySelectorAll('[data-deco]');
  if (decos.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-inview', e.isIntersecting)), { rootMargin: '80px' });
    decos.forEach(d => io.observe(d));
  } else decos.forEach(d => d.classList.add('is-inview'));

  // Testimonials: filter the wall by location, expand long reviews
  const wall = document.querySelector('.tst04');
  if (wall) {
    const chips = [...wall.querySelectorAll('[data-tst-filter]')], items = [...wall.querySelectorAll('[data-loc]')];
    const empty = wall.querySelector('[data-tst-empty]'), count = wall.querySelector('[data-tst-count]'), total = wall.querySelectorAll('.tst-card').length;
    wall.addEventListener('click', e => {
      const chip = e.target.closest('[data-tst-filter]'), more = e.target.closest('.tst-more');
      if (chip) {
        const area = chip.dataset.tstFilter; let shown = 0;
        chips.forEach(c => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', String(on)); });
        items.forEach(it => { const show = !area || it.dataset.loc === area; it.hidden = !show; if (show && it.classList.contains('tst-card')) shown++; });
        wall.querySelectorAll('.tst-col').forEach(col => { col.hidden = !col.querySelector('[data-loc]:not([hidden])'); });
        empty.hidden = shown > 0;
        empty.textContent = shown ? '' : 'There are no ' + area + ' reviews in this sample. The full list of 150+ reviews loads here.';
        count.textContent = area ? (shown ? 'Showing ' + shown + (shown === 1 ? ' review' : ' reviews') + ' from ' + area : '') : 'Showing ' + total + ' of 150+ reviews';
      } else if (more) {
        const p = document.getElementById(more.getAttribute('aria-controls')), open = more.getAttribute('aria-expanded') !== 'true';
        p.textContent = open ? p.dataset.full : p.dataset.ex;
        more.setAttribute('aria-expanded', String(open)); more.textContent = open ? 'Show less' : 'Read more';
      }
    });
  }
})();
