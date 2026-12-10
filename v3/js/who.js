// "Who needs care?" card (service hero and every Final CTA). Tap a tile: it shows as selected for 250ms, then the Care Request
// dialog opens on Step 2 of 8 with the answer carried over. All cards on a page share the answer, and it is kept for the session.
// Without JS the tiles are plain links to /care-request?who=<key>.
(() => {
  const cards = [...document.querySelectorAll('[data-who]')]; if (!cards.length) return;
  const KEY = 'care-who';
  const get = () => { try { return sessionStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const set = v => { try { v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY); } catch (e) {} };
  const paint = v => cards.forEach(c => c.querySelectorAll('[data-who-opt]').forEach(t => { const on = t.dataset.whoOpt === v; t.classList.toggle('is-on', on); on ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'); }));
  paint(get());
  let timer;
  cards.forEach(card => card.addEventListener('click', e => {
    const t = e.target.closest('[data-who-opt]'); if (!t) return;
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const v = t.dataset.whoOpt; set(v); paint(v);
    const slug = location.pathname.replace(/^\/|\/$/g, '') || 'home';
    (window.dataLayer = window.dataLayer || []).push({ event: 'step_complete', step: 1, who: v, source: slug + (card.dataset.whoSrc === 'hero' ? '' : ':final-cta') });
    clearTimeout(timer);
    timer = setTimeout(() => { if (window.careModal) window.careModal.open(t.getAttribute('href'), t); else location.href = t.href; }, 250);
  }));
  // the dialog reports the answer when it is changed inside the flow
  addEventListener('message', e => { if (e.origin === location.origin && e.data && e.data.care === 'who') { set(e.data.who); paint(e.data.who); } });
})();
