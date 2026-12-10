/* Global motion: fit tall media sections to one screen, and reveal boxes subtly on scroll */
(function () {
  var root = document.documentElement;

  /* ---- data-fit: scale the media block so its section is never taller than the viewport ---- */
  var fits = [].slice.call(document.querySelectorAll('[data-fit]'));
  function fit() {
    var z = parseFloat(root.style.zoom) || 1, vh = innerHeight / z;
    fits.forEach(function (el) {
      var sec = el.closest('section');
      el.style.zoom = '';
      sec.classList.toggle('fit-on', innerWidth >= 1024);
      if (innerWidth < 1024) return;
      var other = sec.offsetHeight - el.offsetHeight;
      var cap = parseFloat(el.getAttribute('data-fit')) || 1; /* widest the layout allows */
      var k = Math.max(0.5, Math.min(cap, (vh - other) / el.offsetHeight));
      if (k < 1) el.style.zoom = k.toFixed(4);
    });
  }
  if (fits.length) { fit(); addEventListener('resize', fit); addEventListener('load', fit); }

  /* ---- above the fold: the service hero card always shows whole on first load; its photo gives up the height ---- */
  var card = document.querySelector('.svc03-frame > .who'), photo = card && card.querySelector('.who-photo');
  function fold() {
    photo.style.height = ''; photo.classList.remove('is-off');
    if (innerWidth < 1024) return;
    var z = parseFloat(root.style.zoom) || 1, r = card.getBoundingClientRect();
    var over = (r.top + scrollY + r.height) - (innerHeight - 20);
    if (over <= 0) return;
    var h = photo.offsetHeight - over / z;
    if (h < 72) photo.classList.add('is-off'); else photo.style.height = Math.floor(h) + 'px';
  }
  if (photo) { fold(); addEventListener('resize', fold); addEventListener('load', fold); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fold); }

  /* ---- reveal ---- */
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SKIP = '.s08-steps, .s03-carousel, [data-no-reveal]';
  function flow(el) { var p = getComputedStyle(el).position; return p !== 'absolute' && p !== 'fixed'; }
  function boxes(el, depth) {
    /* a row or grid of 3+ sibling boxes is revealed box by box; anything else as one block */
    var kids = [].filter.call(el.children, flow);
    var same = kids.length >= 3 && kids.length <= 24 && kids.every(function (k) { return k.tagName === kids[0].tagName; });
    if (same && !el.matches(SKIP)) return kids.map(function (k, i) { return { el: k, i: i % 6 }; });
    if (depth < 2 && kids.length && kids.length <= 3 && !el.matches(SKIP)) {
      var out = [];
      kids.forEach(function (k) { out = out.concat(boxes(k, depth + 1)); });
      if (out.length > kids.length) return out;
    }
    return [{ el: el, i: 0 }];
  }
  var items = [];
  [].forEach.call(document.querySelectorAll('main > section > .frame'), function (frame) {
    [].filter.call(frame.children, flow).forEach(function (c) { items = items.concat(boxes(c, 0)); });
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      el.classList.add('rv-in');
      setTimeout(function () { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rv-d'); }, 1300);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  items.forEach(function (it) {
    var r = it.el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return; /* already on screen at load: leave as is, no flash */
    it.el.classList.add('rv');
    it.el.style.setProperty('--rv-d', it.i * 70 + 'ms');
    io.observe(it.el);
  });
})();
