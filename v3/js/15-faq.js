/* 15 · FAQ accordion: one panel open at a time, the open one can be closed. Arrow keys, Home and End move between questions. */
(function () {
  var root = document.querySelector('[data-s15-accordion]');
  if (!root) return;
  var btns = Array.prototype.slice.call(root.querySelectorAll('.s15-btn'));
  function set(btn, open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.closest('.s15-item').classList.toggle('is-open', open);
  }
  btns.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btns.forEach(function (b) { if (b !== btn) set(b, false); });
      set(btn, !open);
    });
    btn.addEventListener('keydown', function (e) {
      var to = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : null;
      if (to === null) return;
      e.preventDefault();
      btns[(to + btns.length) % btns.length].focus();
    });
  });
})();
