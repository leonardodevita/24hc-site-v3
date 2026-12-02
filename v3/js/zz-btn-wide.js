// A button stretched to the full width of its container reads as a centred label; the arrow chip is dropped there.
(() => {
  const mark = () => document.querySelectorAll('.v3 .btn').forEach(b => {
    if (!b.querySelector('.chip')) return;
    const p = b.parentElement; if (!p || !b.offsetWidth) return;
    const cs = getComputedStyle(p); const inner = p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    b.classList.toggle('btn--wide', b.offsetWidth >= 260 && b.offsetWidth >= inner - 2 && inner > 0);
  });
  let t; const run = () => { clearTimeout(t); t = setTimeout(mark, 60); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', mark) : mark();
  addEventListener('load', mark); addEventListener('resize', run);
})();
