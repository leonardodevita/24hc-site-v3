// Request Care opens the care-request flow in a large dialog over the current page (the /care-request page still works on its own).
(() => {
  const root = document.documentElement;
  // Inside the dialog: the flow drops its outer page chrome and its links leave the dialog
  if (window.self !== window.top && document.body.classList.contains('pg-care')) {
    root.classList.add('care-embed');
    const base = document.createElement('base'); base.target = '_top'; document.head.appendChild(base);
    addEventListener('keydown', e => { if (e.key === 'Escape') parent.postMessage('care-close', location.origin); });
    // No scrolling inside the dialog on desktop: when a step is taller than the dialog, the whole flow is scaled down until it fits
    const fit = () => {
      const w = innerWidth; if (w < 1024) return;
      const set = k => { root.style.zoom = k === 1 ? '' : k; root.style.setProperty('--z', k); };
      let k = w < 1440 ? w / 1440 : 1; set(k);
      const over = () => root.scrollHeight > root.clientHeight + 1;
      if (!over()) return;
      // Largest scale that fits (content reflows as it scales, so search instead of estimating)
      let lo = .5, hi = k;
      for (let i = 0; i < 8; i++) { const m = (lo + hi) / 2; set(m); over() ? hi = m : lo = m; }
      set(lo);
    };
    let raf; const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
    new MutationObserver(later).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'], childList: true });
    addEventListener('resize', later); addEventListener('load', later); later();
    return;
  }
  if (document.body.classList.contains('pg-care')) return;
  // The flow stays loaded while the page is open: closing keeps the answers, reopening resumes on the same step.
  let dlg, frame, last, loaded = false, done = false;
  const others = () => [...document.body.children].filter(el => el !== dlg && el.tagName !== 'SCRIPT');
  const build = () => {
    dlg = document.createElement('div'); dlg.className = 'cm'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'Request Care');
    dlg.innerHTML = '<div class="cm-box"><iframe class="cm-frame" title="Request Care"></iframe><button class="cm-x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
    document.body.appendChild(dlg);
    frame = dlg.querySelector('.cm-frame');
    frame.addEventListener('load', () => { if (frame.getAttribute('src')) { loaded = true; dlg.classList.add('is-ready'); } });
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.cm-x')) close(); });
  };
  const open = (src, opener) => {
    if (!dlg) build();
    last = opener || document.activeElement;
    // pages with their own lead source (body data-lead, e.g. the Veterans page) pass it to the form
    const u = new URL(src, location.href), lead = document.body.dataset.lead || '', who = u.searchParams.get('who');
    if (lead) { u.searchParams.set('lead', lead); src = u.pathname + u.search + u.hash; }
    if (loaded && !done && frame.contentWindow) {
      frame.contentWindow.postMessage({ care: 'set-lead', lead }, location.origin);
      if (who) frame.contentWindow.postMessage({ care: 'set-who', who }, location.origin);
      dlg.classList.add('is-ready');
    } else { loaded = done = false; dlg.classList.remove('is-ready'); frame.src = src; }
    root.classList.add('cm-open'); dlg.classList.add('is-open');
    others().forEach(el => { el.inert = true; });
    dlg.querySelector('.cm-x').focus();
  };
  const close = () => {
    if (!dlg || !dlg.classList.contains('is-open')) return;
    dlg.classList.remove('is-open'); root.classList.remove('cm-open');
    others().forEach(el => { el.inert = false; });
    if (last && last.focus) last.focus();
  };
  window.careModal = { open, close };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname.replace(/\/$/, '') !== '/care-request') return;
    e.preventDefault(); open(u.pathname + u.search + u.hash, a);
  });
  // a Request Care click that came in before this script had loaded (held by the inline script in the page head)
  if (window.__careEarly) { const a = window.__careEarly; window.__careEarly = null; open(a.getAttribute('href'), a); }
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('message', e => { if (e.origin !== location.origin) return; if (e.data === 'care-close') close(); else if (e.data && e.data.care === 'done') done = true; });
})();
