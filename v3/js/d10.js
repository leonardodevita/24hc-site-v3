// Figma sync 2026-12-10, small behaviours.
(() => {
  // Decor circles only animate while their section is on screen
  const decos = document.querySelectorAll('[data-deco]');
  if (decos.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('is-inview', e.isIntersecting)), { rootMargin: '80px' });
    decos.forEach(d => io.observe(d));
  } else decos.forEach(d => d.classList.add('is-inview'));
})();
