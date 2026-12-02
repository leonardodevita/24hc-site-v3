// Request Care opens the care-request flow in a large dialog over the current page (the /care-request page still works on its own).
(() => {
  const root = document.documentElement;
  // Inside the dialog: the flow drops its outer page chrome and its links leave the dialog
  if (window.self !== window.top && document.body.classList.contains('pg-care')) {
    root.classList.add('care-embed');
    const base = document.createElement('base'); base.target = '_top'; document.head.appendChild(base);
    addEventListener('keydown', e => { if (e.key === 'Escape') parent.postMessage('care-close', location.origin); });
    return;
  }
  if (document.body.classList.contains('pg-care')) return;
  let dlg, frame, last;
  const build = () => {
    dlg = document.createElement('div'); dlg.className = 'cm'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'Request Care');
    dlg.innerHTML = '<div class="cm-box"><iframe class="cm-frame" title="Request Care"></iframe><button class="cm-x" type="button" aria-label="Close"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>';
    document.body.appendChild(dlg);
    frame = dlg.querySelector('.cm-frame');
    frame.addEventListener('load', () => dlg.classList.add('is-ready'));
    dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.cm-x')) close(); });
  };
  const open = src => {
    if (!dlg) build();
    last = document.activeElement;
    dlg.classList.remove('is-ready'); frame.src = src;
    root.classList.add('cm-open'); dlg.classList.add('is-open');
    dlg.querySelector('.cm-x').focus();
  };
  const close = () => {
    if (!dlg || !dlg.classList.contains('is-open')) return;
    dlg.classList.remove('is-open', 'is-ready'); root.classList.remove('cm-open'); frame.src = 'about:blank';
    if (last && last.focus) last.focus();
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return;
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname.replace(/\/$/, '') !== '/care-request') return;
    e.preventDefault(); open(u.pathname + u.search + u.hash);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('message', e => { if (e.origin === location.origin && e.data === 'care-close') close(); });
})();
