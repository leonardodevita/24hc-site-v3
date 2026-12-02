// Links and forms marked data-tbd by the build have no page yet: show a message instead of navigating.
(() => {
  let box, timer;
  const show = () => {
    if (!box) { box = document.createElement('div'); box.className = 'tbd-toast'; box.setAttribute('role', 'status'); box.textContent = 'To be built at a later phase.'; document.body.appendChild(box); }
    box.classList.remove('is-on'); void box.offsetWidth; box.classList.add('is-on');
    clearTimeout(timer); timer = setTimeout(() => box.classList.remove('is-on'), 2600);
  };
  document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a[data-tbd]')) { e.preventDefault(); show(); } });
  document.addEventListener('submit', e => { if (e.target.matches('form[data-tbd]')) { e.preventDefault(); show(); } });
})();
