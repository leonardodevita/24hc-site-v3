/* Shared YouTube lightbox. Any element with data-yt="<youtube id>" opens it on click.
   The iframe is created only on click. Esc, the close button and a backdrop click close it; focus returns to the trigger. */
(function () {
  var lb = null, trigger = null;

  function close() {
    if (!lb) return;
    var el = lb, back = trigger;
    lb = null; trigger = null;
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('focusin', onFocusIn, true);
    document.documentElement.classList.remove('s09-lb-lock');
    el.parentNode.removeChild(el); /* removing the iframe stops playback */
    if (back && back.focus) back.focus();
  }

  function onKey(e) {
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); }
  }

  function onFocusIn(e) {
    if (lb && !lb.contains(e.target)) lb.querySelector('.s09-lb-close').focus();
  }

  function open(id, from) {
    if (lb) close();
    trigger = from;
    var label = from.getAttribute('data-yt-title') || 'Video';
    lb = document.createElement('div');
    lb.className = 's09-lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', label);

    var dialog = document.createElement('div');
    dialog.className = 's09-lb-dialog';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 's09-lb-close';
    btn.setAttribute('aria-label', 'Close video');
    btn.textContent = '×';
    btn.addEventListener('click', close);

    var frame = document.createElement('div');
    frame.className = 's09-lb-frame';
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&playsinline=1';
    iframe.title = label;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    frame.appendChild(iframe);

    dialog.appendChild(btn);
    dialog.appendChild(frame);
    lb.appendChild(dialog);
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });

    document.body.appendChild(lb);
    document.documentElement.classList.add('s09-lb-lock');
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', onFocusIn, true);
    lb.offsetWidth; /* reflow so the fade in runs */
    lb.classList.add('is-open');
    btn.focus();
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-yt]') : null;
    if (!t) return;
    var id = t.getAttribute('data-yt');
    if (!id) return;
    e.preventDefault();
    open(id, t);
  });
})();
