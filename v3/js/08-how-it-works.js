/* 08 · How It Works: scroll driven step progress */
(function () {
  var sec = document.querySelector('.s08');
  if (!sec || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var steps = [].slice.call(sec.querySelectorAll('.s08-step'));
  if (!steps.length) return;
  sec.classList.add('s08--js');
  var ticking = false;
  function update() {
    ticking = false;
    var line = innerHeight * 0.6, now = 0;
    steps.forEach(function (s, i) {
      var n = s.querySelector('.s08-num').getBoundingClientRect();
      var on = i === 0 || n.top + n.height / 2 <= line;
      s.classList.toggle('s08-step--active', on);
      if (on) now = i;
      var rail = s.querySelector('.s08-rail');
      if (rail) {
        var r = rail.getBoundingClientRect();
        var p = r.height ? (line - r.top) / r.height : 0;
        rail.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
      }
    });
    steps.forEach(function (s, i) { s.classList.toggle('s08-step--now', i === now); });
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  update();
})();
