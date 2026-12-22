/* Careers · application form (#apply). Step 1 of 8: the other seven are the Caregiver Application, which opens with these answers carried over (sessionStorage). Nothing is sent. */
(function () {
  var card = document.querySelector('[data-car-apply]');
  if (!card) return;
  var form = card.querySelector('[data-car-form]');
  function digits(v) { var d = v.replace(/\D/g, ''); return d.length === 11 && d[0] === '1' ? d.slice(1) : d; }
  var RULES = {
    name: [function (v) { return v.trim().length >= 2 && /[A-Za-z\u00C0-\u024F]/.test(v); }, 'Enter your full name.'],
    phone: [function (v) { return digits(v).length === 10; }, 'Enter a 10 digit phone number.'],
    city: [function (v) { return /^\d+$/.test(v.trim()) ? /^\d{5}$/.test(v.trim()) : v.trim().length >= 2; }, 'Enter your city or 5 digit ZIP code.'],
    experience: [function (v) { return v !== ''; }, 'Select your years of experience.'],
    hcsb: [function (v) { return v !== ''; }, 'Select one option.']
  };
  function check(el) {
    var rule = RULES[el.name], ok = rule[0](el.value), err = document.getElementById(el.id + '-err');
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    err.textContent = ok ? '' : rule[1];
    err.hidden = ok;
    return ok;
  }
  var fields = Object.keys(RULES).map(function (n) { return form.elements[n]; });
  fields.forEach(function (el) {
    el.addEventListener('blur', function () { if (el.value !== '' || el.getAttribute('aria-invalid') === 'true') check(el); });
    el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', function () { if (el.getAttribute('aria-invalid') === 'true') check(el); });
  });
  var phone = form.elements.phone;
  phone.addEventListener('input', function () {
    if (phone.selectionStart !== phone.value.length) return;
    var d = digits(phone.value).slice(0, 10);
    if (!d.length) return;
    phone.value = d.length < 4 ? '(' + d : d.length < 7 ? '(' + d.slice(0, 3) + ') ' + d.slice(3) : '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = fields.filter(function (el) { return !check(el); });
    if (bad.length) { bad[0].focus(); return; }
    var data = {};
    fields.forEach(function (el) { data[el.name] = el.value.trim(); });
    try { sessionStorage.setItem('car-apply', JSON.stringify(data)); } catch (err) { /* private mode: the application opens without the answers */ }
    var url = '/caregiver-application?from=careers';
    if (window.careModal) window.careModal.open(url, form.querySelector('[type=submit]')); else location.href = url;
  });
})();
