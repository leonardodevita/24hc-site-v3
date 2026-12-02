/* Blog index: category chips + search filter the article cards on the page */
(function () {
  var root = document.querySelector('[data-blg-list]');
  if (!root) return;
  var cards = Array.prototype.slice.call(root.querySelectorAll('.blg05-card'));
  var chips = Array.prototype.slice.call(root.querySelectorAll('[data-filter]'));
  var status = root.querySelector('[data-blg-status]');
  var empty = root.querySelector('[data-blg-empty]');
  var more = root.querySelector('[data-blg-more]');
  var cta = root.querySelector('.blg05-cta');
  var form = document.querySelector('[data-blg-search]');
  var input = form ? form.querySelector('input') : null;
  var total = status ? (status.textContent.match(/of (\d+)/) || [])[1] : '';
  var cat = 'all';
  var index = cards.map(function (c) { return c.textContent.replace(/\s+/g, ' ').toLowerCase(); });

  function apply() {
    var words = input ? input.value.toLowerCase().split(/\s+/).filter(Boolean) : [];
    var shown = 0;
    cards.forEach(function (c, i) {
      var ok = (cat === 'all' || c.getAttribute('data-cat') === cat) && words.every(function (w) { return index[i].indexOf(w) !== -1; });
      c.hidden = !ok;
      if (ok) shown++;
    });
    var filtered = cat !== 'all' || words.length > 0;
    if (status) status.textContent = 'Showing ' + shown + ' of ' + (filtered ? cards.length : total) + ' articles';
    if (empty) empty.hidden = shown > 0;
    if (cta) cta.hidden = shown === 0;
    if (more) more.hidden = filtered;
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      cat = chip.getAttribute('data-filter');
      chips.forEach(function (c) {
        var on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      apply();
    });
  });

  if (form && input) {
    input.addEventListener('input', apply);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      apply();
      root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    var q = new URLSearchParams(location.search).get('q');
    if (q) { input.value = q; apply(); }
  }
  var pre = new URLSearchParams(location.search).get('category');
  var preChip = pre ? root.querySelector('[data-filter="' + pre.replace(/[^a-z]/g, '') + '"]') : null;
  if (preChip) preChip.click();
})();
