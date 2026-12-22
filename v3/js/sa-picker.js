/* Service Areas · city picker. Desktop: a city button or a map pin selects the area card. Phones and tablets: the cards are one
   row that scrolls sideways; the card in view turns its pin orange, and tapping a pin brings its card into view. */
(function () {
  var all = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var btns = all('.sa-btn'), items = all('.sa-item'), pins = all('.sa-pin'), row = document.querySelector('.pg-service-areas .hub10-offices');
  if (!row || !btns.length || btns.length !== items.length || btns.length !== pins.length) return;
  var narrow = matchMedia('(max-width: 1023px)'), calm = matchMedia('(prefers-reduced-motion: reduce)'), now = 0, held = false, timer;
  function show(i) {
    now = i;
    btns.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
    items.forEach(function (el, k) { el.classList.toggle('is-active', k === i); el.querySelector('.hub10-area').classList.toggle('hub10-area--on', k === i); });
    pins.forEach(function (p, k) { p.classList.toggle('is-active', k === i); p.setAttribute('src', '/v3/hub-pin' + (k === i ? '-la' : '') + '.svg'); });
  }
  function left(el) { return el.offsetLeft - items[0].offsetLeft; }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
  pins.forEach(function (p, i) { p.addEventListener('click', function () {
    show(i);
    if (narrow.matches) { held = true; row.scrollTo({ left: left(items[i]), behavior: calm.matches ? 'auto' : 'smooth' }); }
  }); });
  row.addEventListener('scroll', function () {
    if (!narrow.matches) return;
    clearTimeout(timer); timer = setTimeout(function () { held = false; }, 150);
    if (held) return;
    var x = row.scrollLeft, best = 0;
    if (x >= row.scrollWidth - row.clientWidth - 2) best = items.length - 1;
    else items.forEach(function (el, k) { if (Math.abs(left(el) - x) < Math.abs(left(items[best]) - x)) best = k; });
    if (best !== now) show(best);
  }, { passive: true });
})();
