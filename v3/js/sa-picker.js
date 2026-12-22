/* Service Areas · city picker: a city button or a map pin selects the area card and turns its pin orange */
(function () {
  var btns = [].slice.call(document.querySelectorAll('.sa-btn')), items = [].slice.call(document.querySelectorAll('.sa-item')), pins = [].slice.call(document.querySelectorAll('.sa-pin'));
  if (!btns.length || btns.length !== items.length || btns.length !== pins.length) return;
  function show(i) {
    btns.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
    items.forEach(function (el, k) { el.classList.toggle('is-active', k === i); });
    pins.forEach(function (p, k) { p.classList.toggle('is-active', k === i); p.setAttribute('src', '/v3/hub-pin' + (k === i ? '-la' : '') + '.svg'); });
  }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { show(i); }); });
  pins.forEach(function (p, i) { p.addEventListener('click', function () { show(i); }); });
})();
