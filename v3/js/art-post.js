/* Blog post: table of contents scroll highlight, FAQ accordion, share buttons */
(function () {
  var toc = document.querySelector('[data-art-toc]');
  if (!toc) return;
  var links = [].slice.call(toc.querySelectorAll('a[href^="#"]'));
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var ticking = false;
  function spy() {
    ticking = false;
    var current = -1;
    targets.forEach(function (t, i) { if (t && t.getBoundingClientRect().top <= 180) current = i; });
    var body = document.querySelector('[data-art-body]');
    if (body && body.getBoundingClientRect().bottom < 180) current = -1;
    links.forEach(function (a, i) {
      var on = i === current;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
  window.addEventListener('resize', spy);
  spy();

  var faq = document.querySelector('[data-art-faq]');
  if (faq) {
    var btns = [].slice.call(faq.querySelectorAll('.art04-faq-btn'));
    var set = function (btn, open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.closest('.art04-faq-item').classList.toggle('is-open', open);
    };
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
  }

  var share = document.querySelector('[data-art-share]');
  if (share) {
    var url = location.origin + location.pathname;
    var fb = share.querySelector('[data-art-fb]');
    var mail = share.querySelector('[data-art-mail]');
    var copy = share.querySelector('[data-art-copy]');
    if (/^https?:/.test(url) && !/localhost|127\.0\.0\.1/.test(url)) {
      if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
      if (mail) mail.href = 'mailto:?subject=' + encodeURIComponent(document.title) + '&body=' + encodeURIComponent(url);
    }
    if (copy) copy.addEventListener('click', function () {
      var done = function () {
        copy.classList.add('is-copied');
        setTimeout(function () { copy.classList.remove('is-copied'); }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () {});
      else {
        var t = document.createElement('textarea');
        t.value = url; t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(t);
      }
    });
  }
})();
