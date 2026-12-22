// Request Care and the caregiver application open in a large dialog over the current page (a direct visit to /care-request or /caregiver-application lands on Home or Careers with the dialog open).
(() => {
  const root = document.documentElement;
  const TITLES = { '/care-request': 'Request Care', '/caregiver-application': 'Employment Application' };
  const pathOf = u => u.pathname.replace(/\/$/, '');
  const isFlow = ['pg-care', 'pg-apply'].some(c => document.body.classList.contains(c));
  // Inside the dialog: the flow drops its outer page chrome and its links leave the dialog
  if (window.self !== window.top && isFlow) {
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
  if (isFlow) return;
  // The flow stays loaded while the page is open: closing keeps the answers, reopening resumes on the same step.
  // One frame per form, so an unfinished care request and an unfinished application do not overwrite each other.
  let dlg, last; const forms = {};
  const others = () => [...document.body.children].filter(el => el !== dlg && el.tagName !== 'SCRIPT');
  const build = () => {
    dlg = document.createElement('div'); dlg.className = 'cm'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
    dlg.innerHTML = '<div class="cm-box"><button class="cm-x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.cm-x')) close(); });
  };
  const formFor = path => {
    if (forms[path]) return forms[path];
    const f = forms[path] = { frame: document.createElement('iframe'), loaded: false, done: false };
    f.frame.className = 'cm-frame'; f.frame.title = TITLES[path];
    f.frame.addEventListener('load', () => { if (!f.frame.getAttribute('src')) return; f.loaded = true; if (!f.frame.hidden) dlg.classList.add('is-ready'); });
    dlg.querySelector('.cm-box').prepend(f.frame);
    return f;
  };
  const open = (src, opener) => {
    if (!dlg) build();
    last = opener || document.activeElement;
    // pages with their own lead source (body data-lead, e.g. the Veterans page) pass it to the care request
    const u = new URL(src, location.href), path = pathOf(u), lead = document.body.dataset.lead || '', who = u.searchParams.get('who');
    if (lead && path === '/care-request') { u.searchParams.set('lead', lead); src = u.pathname + u.search + u.hash; }
    const f = formFor(path);
    Object.values(forms).forEach(x => { x.frame.hidden = x !== f; });
    dlg.setAttribute('aria-label', TITLES[path]);
    // answers carried over from the Careers form always start the application again
    if (f.loaded && !f.done && !u.searchParams.has('from')) {
      f.frame.contentWindow.postMessage({ care: 'set-lead', lead }, location.origin);
      if (who) f.frame.contentWindow.postMessage({ care: 'set-who', who }, location.origin);
      dlg.classList.add('is-ready');
    } else { f.loaded = f.done = false; dlg.classList.remove('is-ready'); f.frame.src = src + (u.searchParams.has('from') ? '&t=' + Date.now() : ''); }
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
    if (u.origin !== location.origin || !TITLES[pathOf(u)]) return;
    e.preventDefault(); open(u.pathname + u.search + u.hash, a);
  });
  // a click on one of these links that came in before this script had loaded (held by the inline script in the page head)
  if (window.__careEarly) { const a = window.__careEarly; window.__careEarly = null; open(a.getAttribute('href'), a); }
  const asked = new URLSearchParams(location.search), form = { care: '/care-request', application: '/caregiver-application' }[asked.get('form')];
  if (form) {
    asked.delete('form'); const q = asked.toString() ? '?' + asked : '';
    history.replaceState(null, '', location.pathname + location.hash); open(form + q);
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('message', e => { if (e.origin !== location.origin) return; if (e.data === 'care-close') close(); else if (e.data && e.data.care === 'done') Object.values(forms).forEach(f => { if (f.frame.contentWindow === e.source) f.done = true; }); });
})();
