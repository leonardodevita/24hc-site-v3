/* Multistep flows: Care Request (/care-request) and, with data-care-app on the card, the Caregiver Application (/caregiver-application).
   One step visible at a time. Nothing is sent: the last step shows the confirmation. */
(function () {
  var card = document.querySelector('[data-care]');
  if (!card) return;
  var $ = function (s, r) { return (r || card).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || card).querySelectorAll(s)); };
  var form = $('[data-care-form]'), steps = $$('.care-step'), head = $('.care-head'), bar = $('[data-care-bar]'), prog = $('.care-prog');
  var stepno = $('[data-care-stepno]'), alertBox = $('[data-care-alert]'), photos = $$('.care-photo'), ctxs = $$('.care-ctx');
  var LAST = steps.length - 1, QUESTIONS = LAST - 1, i = 0, timer = 0, pointer = false, app = card.hasAttribute('data-care-app');
  var OFFSET = 0; /* 1 when the first step was already answered on the Careers page: the application then counts 2 of 8 to 8 of 8 */
  var RULES = {
    zip: function (v) { return /^\d{5}$/.test(v.trim()); },
    name: function (v) { return v.trim().length >= 2 && /[A-Za-zÀ-ɏ]/.test(v); },
    phone: function (v) { return digits(v).length === 10; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    years: function (v) { return /^\d{1,2}$/.test(v.trim()); },
    text: function (v) { return v.trim().length >= 2; },
    pick: function (v) { return v !== ''; }
  };
  function digits(v) { var d = v.replace(/\D/g, ''); return d.length === 11 && d[0] === '1' ? d.slice(1) : d; }
  function val(name) { var el = form.querySelector('[name="' + name + '"]:checked'); return el ? el.value : ''; }

  function show(n, back) {
    clearTimeout(timer);
    var prev = steps[i], s = steps[n];
    prev.hidden = true; prev.classList.remove('is-in', 'is-back');
    i = n; s.hidden = false; s.classList.add('is-in'); s.classList.toggle('is-back', !!back);
    photos.forEach(function (p, k) { p.classList.toggle('is-on', k === i); });
    ctxs.forEach(function (c, k) { c.hidden = k !== i; });
    var pct = i === 0 ? 0 : (Math.min(i, QUESTIONS) + OFFSET) / (QUESTIONS + OFFSET) * 100;
    bar.style.width = pct + '%'; prog.setAttribute('aria-valuenow', Math.round(pct));
    var label = s.getAttribute('data-label').split('|');
    stepno.innerHTML = '<b></b><span aria-hidden="true">·</span><span></span>';
    stepno.firstChild.textContent = label.length > 1 ? label[0] : 'Step ' + (i + OFFSET) + ' of ' + (QUESTIONS + OFFSET);
    stepno.lastChild.textContent = label[label.length - 1];
    stepno.children[1].hidden = stepno.lastChild.hidden = !stepno.lastChild.textContent;
    alertBox.textContent = '';
    if (i === LAST - 1) (app ? appSummary : summary)();
    if (i === LAST && window.self !== window.top) parent.postMessage({ care: 'done' }, location.origin);
    window.scrollTo(0, 0);
    var target = (app ? $('[data-autofocus]', s) : i === 6 || i === 8 ? $('.care-input', s) : i === 7 ? $('.care-textarea', s) : null) || $('.care-h', s);
    target.focus({ preventScroll: true });
  }

  function setErr(p, on) { p.hidden = !on; p.textContent = on ? p.getAttribute('data-msg') : ''; }
  function validate() {
    var s = steps[i], first = null, msg = '';
    $$('[data-req], [data-req-any]', s).forEach(function (g) {
      var p = document.getElementById(g.getAttribute('aria-describedby')), ok = !!g.querySelector('input:checked');
      setErr(p, !ok);
      if (!ok && !first) { first = g.querySelector('input'); msg = p.getAttribute('data-msg'); }
    });
    $$('[data-rule]', s).forEach(function (el) {
      var p = document.getElementById(el.getAttribute('aria-describedby')), ok = RULES[el.getAttribute('data-rule')](el.value);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true'); setErr(p, !ok);
      if (!ok && !first) { first = el; msg = p.getAttribute('data-msg'); }
    });
    if (first) { alertBox.textContent = msg; first.focus(); }
    return !first;
  }
  function next() { if (i < LAST && validate()) show(i + 1); }

  function summary() {
    var who = val('who'), age = val('age'), n = $$('[name="needs"]:checked', form).length, zip = form.elements.zip.value.trim();
    who = who === 'Myself' || who === 'Someone else' ? who : who.replace(/^My /, '').replace(/^./, function (c) { return c.toUpperCase(); });
    var data = { who: [who, age].filter(Boolean).join(', '), needs: n ? n + (n === 1 ? ' need' : ' needs') : '', start: val('start'), zip: RULES.zip(zip) ? zip : '' };
    Object.keys(data).forEach(function (k) { var el = $('[data-sum="' + k + '"]'); el.hidden = !data[k]; el.lastElementChild.textContent = data[k]; });
  }
  function appSummary() {
    var n = $$('[name="conditions"]:checked', form).length, shifts = $$('[name="shift"]:checked', form).map(function (el) { return el.value; }).join(' & ');
    var city = form.elements.city.value.trim(), st = form.elements.state.value;
    var data = { position: val('position'), conditions: n ? n + (n === 1 ? ' condition' : ' conditions') : '', shift: shifts, place: [city, st].filter(Boolean).join(', ') };
    Object.keys(data).forEach(function (k) { var el = $('[data-sum="' + k + '"]'); el.hidden = !data[k]; el.lastElementChild.textContent = data[k]; });
  }
  /* Resume upload (application): shows the chosen file, refuses files over 2MB. Nothing is uploaded in the prototype. */
  function fileNote(input) {
    var f = input.files && input.files[0], box = input.closest('.care-drop'), msg = $('[data-care-file]', box), errp = document.getElementById(input.getAttribute('aria-describedby'));
    var big = !!f && f.size > 2 * 1024 * 1024;
    if (big) input.value = '';
    setErr(errp, big);
    box.classList.toggle('is-set', !!f && !big);
    msg.textContent = f && !big ? f.name : 'Select File to Upload';
  }
  function count() {
    var n = $$('[name="' + (app ? 'conditions' : 'needs') + '"]:checked', form).length;
    $('[data-care-count] span').textContent = n + ' selected';
  }
  /* Availability note: shown for Southern California ZIP codes (900xx to 935xx). The city name needs a real lookup; only Pasadena (911xx) is named. */
  function zipNote() {
    var v = form.elements.zip.value.trim(), note = $('[data-care-zipnote]'), p3 = +v.slice(0, 3), ok = RULES.zip(v) && p3 >= 900 && p3 <= 935;
    if (!note) return;
    if (ok) $('[data-care-zipcity]').textContent = p3 === 911 ? 'Pasadena, CA' : v;
    note.hidden = !ok;
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); });
  card.addEventListener('pointerdown', function () { pointer = true; });
  card.addEventListener('click', function (e) {
    var t = e.target.closest('[data-care-next], [data-care-back], [data-care-skip], [data-care-edit]');
    if (!t) return;
    if (t.hasAttribute('data-care-next')) next();
    else if (t.hasAttribute('data-care-back')) { if (i > 0) show(i - 1, true); }
    else if (t.hasAttribute('data-care-skip')) show(i + 1);
    else show(1, true);
  });
  form.addEventListener('change', function (e) {
    var t = e.target, set = t.closest('[data-req], [data-req-any]');
    if (set && set.querySelector('input:checked')) setErr(document.getElementById(set.getAttribute('aria-describedby')), false);
    if (t.name === 'needs' || t.name === 'conditions') count();
    if (t.type === 'file') fileNote(t);
    /* single select steps advance on their own after a pointer or shortcut choice (arrow keys only move the selection) */
    if (t.type === 'radio' && pointer && t.closest('.care-step--auto')) { var at = i; clearTimeout(timer); timer = setTimeout(function () { if (i === at) next(); }, 350); }
  });
  form.addEventListener('input', function (e) {
    var t = e.target;
    if (t.name === 'zip') { t.value = t.value.replace(/\D/g, '').slice(0, 5); zipNote(); }
    if (t.name === 'years') t.value = t.value.replace(/\D/g, '').slice(0, 2);
    if (t.name === 'phone') {
      var d = digits(t.value).slice(0, 10);
      t.value = d.length > 6 ? '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6) : d.length > 3 ? '(' + d.slice(0, 3) + ') ' + d.slice(3) : d;
    }
    var rule = t.getAttribute('data-rule');
    if (rule && t.getAttribute('aria-invalid') === 'true' && RULES[rule](t.value)) { t.setAttribute('aria-invalid', 'false'); setErr(document.getElementById(t.getAttribute('aria-describedby')), false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target, tag = t.tagName, typing = tag === 'TEXTAREA' || (tag === 'INPUT' && !/^(radio|checkbox)$/.test(t.type));
    if (e.key === 'Enter') {
      if (tag === 'TEXTAREA' || t.closest('a, button') || i === LAST) return;
      e.preventDefault(); next();
      return;
    }
    pointer = false;
    if (typing || e.key.length !== 1) return;
    var opt = steps[i].querySelector('[data-key="' + e.key.toLowerCase() + '"] input');
    if (!opt) return;
    e.preventDefault(); opt.checked = true; opt.focus(); pointer = true;
    opt.dispatchEvent(new Event('change', { bubbles: true }));
    pointer = false;
  });
  count();

  /* Answer carried over from a "Who needs care?" card (service hero or Final CTA): /care-request?who=parent opens on Step 2 with it selected. */
  var WHO = { myself: 'Myself', parent: 'My parent', grandparent: 'My grandparent', spouse: 'My spouse', sibling: 'My sibling', someone: 'Someone else' };
  var chip = $('[data-care-who-chip]'), embedded = window.self !== window.top;
  function keyOf(v) { for (var k in WHO) if (WHO[k] === v) return k; return ''; }
  function chipSync() { var v = val('who'); if (chip) { chip.hidden = !(v && card.classList.contains('care-prefill')); chip.firstElementChild.textContent = 'Who needs care: ' + v; } }
  function setWho(k, jump) {
    var el = WHO[k] && form.querySelector('[name="who"][value="' + WHO[k] + '"]'); if (!el) return;
    el.checked = true; card.classList.add('care-prefill'); chipSync();
    if (jump && i <= 1) show(2);
  }
  form.addEventListener('change', function (e) {
    if (e.target.name !== 'who') return;
    chipSync();
    if (embedded) parent.postMessage({ care: 'who', who: keyOf(e.target.value) }, location.origin);
  });
  addEventListener('message', function (e) { if (e.origin === location.origin && e.data && e.data.care === 'set-who') setWho(e.data.who, true); });
  var params = new URLSearchParams(location.search), q = params.get('who');
  if (q) setWho(q, true);
  /* Lead source: the Veterans page opens the same form with ?lead=veterans. It travels as a hidden field and shows as a small tag in the top bar. */
  function setLead(v) {
    var el = form.elements.lead_source; if (!el) return;
    el.value = v === 'veterans' ? 'Veterans Program' : 'Website';
    var tag = $('[data-care-lead]'); if (tag) tag.hidden = v !== 'veterans';
  }
  setLead(params.get('lead'));
  addEventListener('message', function (e) { if (e.origin === location.origin && e.data && e.data.care === 'set-lead') setLead(e.data.lead); });
  /* Coming from the Careers form: fill what was already answered and start at the next step. */
  if (app && params.get('from') === 'careers') {
    var got = null; try { got = JSON.parse(sessionStorage.getItem('car-apply')); } catch (err) { got = null; }
    if (got && got.name) {
      OFFSET = 1;
      form.elements.name.value = got.name; form.elements.phone.value = got.phone;
      if (/^\d{5}$/.test(got.city)) form.elements.zip.value = got.city; else form.elements.city.value = got.city;
      var y = form.elements.years; y.removeAttribute('data-rule'); y.removeAttribute('maxlength'); y.value = got.experience;
      if (form.elements.hcsb) form.elements.hcsb.value = got.hcsb;
      show(1);
    }
  }
})();
