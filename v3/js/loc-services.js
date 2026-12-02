/* Pasadena · services accordion (one panel open at a time, the open one can be closed). */
(function () {
  var root = document.querySelector('[data-loc-accordion]');
  if (!root) return;
  var items = [].slice.call(root.querySelectorAll('.loc07-item'));
  function set(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.loc07-row').setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  items.forEach(function (item) {
    item.querySelector('.loc07-row').addEventListener('click', function () {
      var open = !item.classList.contains('is-open');
      items.forEach(function (o) { if (o !== item) set(o, false); });
      set(item, open);
    });
  });
})();
