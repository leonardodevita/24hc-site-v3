/* Contact Us form: checks the three required fields and shows the confirmation. Nothing is sent in the prototype. */
(function () {
  var box = document.querySelector('[data-contact]'); if (!box) return;
  var form = box.querySelector('form'), done = box.querySelector('.ct-done');
  var digits = function (v) { var d = v.replace(/\D/g, ''); return d.length === 11 && d[0] === '1' ? d.slice(1) : d; };
  var RULES = { name: function (v) { return v.trim().length >= 2; }, phone: function (v) { return digits(v).length === 10; }, email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); } };
  function check(el) {
    var ok = RULES[el.name](el.value), p = document.getElementById(el.getAttribute('aria-describedby'));
    el.setAttribute('aria-invalid', String(!ok)); p.textContent = ok ? '' : p.getAttribute('data-msg'); p.hidden = ok; return ok;
  }
  var fields = Object.keys(RULES).map(function (n) { return form.elements[n]; });
  fields.forEach(function (el) { el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(el); }); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = fields.filter(function (el) { return !check(el); });
    if (bad.length) { bad[0].focus(); return; }
    form.hidden = true; done.hidden = false; done.focus();
  });
})();
