/* 17 · Service Areas (Home and Services Hub): hovering or focusing a city card turns its pin on the map orange */
(function () {
  /* card order -> pin order. The LA metro has 11 cities and 7 pins, so nearby cities share the closest pin. */
  var HOME = [11, 2, 7, 1, 3, 5, 6, 0, 4, 5, 2, 6, 4, 8, 9, 10];
  /* shared block (Services, About): Thousand Oaks comes first in the list and its pin is the last one */
  var HUB = [11, 10, 1, 6, 0, 2, 4, 5, 3, 4, 1, 5, 3, 7, 8, 9];
  [['.s17-area', '.s17-pin', 's17-area--on', HOME], ['.hub10-area', '.hub10-pin', 'hub10-area--on', HUB]].forEach(function (c) {
    var MAP = c[3];
    var cards = [].slice.call(document.querySelectorAll(c[0])), pins = [].slice.call(document.querySelectorAll(c[1]));
    if (cards.length !== MAP.length || pins.length !== 12) return;
    var blue = pins[0].getAttribute('src'), orange = pins[11].getAttribute('src');
    function show(i) {
      cards.forEach(function (a, k) { a.classList.toggle(c[2], k === i); });
      pins.forEach(function (p, k) {
        var on = k === MAP[i];
        if (p.getAttribute('src') !== (on ? orange : blue)) p.setAttribute('src', on ? orange : blue);
        p.classList.toggle('pin-on', on);
      });
    }
    cards.forEach(function (a, i) {
      a.addEventListener('mouseenter', function () { show(i); });
      a.addEventListener('focus', function () { show(i); });
    });
    var list = cards[0].closest('ul');
    list.addEventListener('mouseleave', function () { show(0); });
    list.addEventListener('focusout', function (e) { if (!list.contains(e.relatedTarget)) show(0); });
    pins.forEach(function (p) { p.classList.add('pin-js'); });
    pins[11].classList.add('pin-on');
  });
})();
