// Service pages: hero "Request a call back" form. There is no backend yet, so a valid submit only shows the
// confirmation message from the copy document. Replace the body of the handler when the form endpoint exists.
(function () {
  var form = document.querySelector('.svc03-form');
  if (!form) return;
  var done = form.querySelector('.svc03-done');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    form.classList.add('is-sent');
    if (done) done.hidden = false;
  });
})();
