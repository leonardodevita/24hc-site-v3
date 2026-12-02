// Care Request · Multistep Form (Typeform style) · V3. Figma 967:5593 (ten 1440px screens: welcome, 8 steps, thank you).
// Layout from Figma, copy from reference/core-website-copy.md (Care Request part). Behaviour in v3/js/care-form.js.
// The frame has its own chrome (photo side panel with logo, top bar with progress), so the site header and footer are off.
const TEL = 'tel:+18666817778', PHONE = '(866) 681-7778', LIVE = 'https://www.24hourcaregivers.com';
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const img = (f, s, c = '') => `<img${c ? ` class="${c}"` : ''} src="/v3/${f}" alt="" width="${s}" height="${s}">`;

/* ---------- side panel: one photo + context card per screen ---------- */
// pos: horizontal position and displayed aspect ratio of the photo, from the Figma crop (width % and left % of the 568x866 box)
const stars = `<span class="care-stars">${img('icon-star.svg', 20).repeat(5)}</span>`;
const ratings = `<div class="care-rate" role="img" aria-label="Rated 4.9 out of 5 on Yelp and 4.9 out of 5 on Google">
        <span class="care-rate-i">${stars}<b>4.9</b><img src="/v3/care-yelp.svg" alt="" width="60" height="24"></span>
        <span class="care-rate-i">${stars}<b>4.9</b><span class="care-google"><img src="/v3/sheet-logos.png" alt=""></span></span>
      </div>`;
const kicker = (icon, t) => `<p class="care-kicker"><i>${img(`care-k-${icon}.svg`, 18)}</i>${esc(t)}</p>`;
const VISUALS = [
  { node: '967:5655', photo: 'care-photo-00.webp', crop: [286.81, 124.29], ctx: `${ratings}<p class="care-ctx-l">5,000+ Southern California families have trusted us with the people they love since 2008.</p>` },
  { node: '967:5769', photo: 'care-photo-01.webp', crop: [224.94, 47.5], ctx: `${kicker('heart', 'Family-owned & operated')}<p class="care-ctx-t" style="width:399px">We care for your family the way we care for our own. That’s been our promise since 2008.</p>` },
  { node: '967:5816', photo: 'care-photo-02.webp', crop: [266.5, 74.79], ctx: `${kicker('sparkles', 'Why we ask')}<p class="care-ctx-t">We match caregivers on 10+ compatibility factors, from personality and language to gender preference.</p>` },
  { node: '967:5870', photo: 'care-photo-03.webp', ctx: `${kicker('stethoscope', 'Skilled caregivers')}<p class="care-ctx-t">Many of our caregivers have CNA, HHA, hospice or clinical backgrounds, so we can match specific needs.</p>` },
  { node: '967:5952', photo: 'care-photo-04.jpg', ctx: `${kicker('zap', 'Fast response')}<p class="care-ctx-t">A Care Coordinator reaches out within 24 hours, or the same day for urgent situations.</p>` },
  { node: '967:6001', photo: 'care-photo-05.webp', ctx: `${kicker('shield', 'Long-term care insurance')}<p class="care-ctx-t">Have a policy? We help with qualifying, claims handling and direct billing, so you get the most out of it.</p>` },
  { node: '967:6051', photo: 'care-photo-06.png', crop: [117.45, 0.06], map: true, ctx: `${kicker('map-pin', 'Serving Southern California')}<p class="care-ctx-t">Los Angeles, Orange County, San Diego and the surrounding communities.</p>` },
  { node: '967:6095', photo: 'care-photo-07.webp', ctx: `${kicker('users', 'The right fit, guaranteed')}<p class="care-ctx-t" style="width:370px">Not happy with your caregiver? We’ll match you with someone new, quickly.</p>` },
  { node: '967:6144', photo: 'care-photo-08.webp', ctx: `${ratings}<blockquote class="care-ctx-q">“Marlene became an integral part of our family. She gave my wife and me real peace of mind.”</blockquote><p class="care-ctx-by">David, Thousand Oaks</p>` },
  { node: '967:6247', photo: 'care-photo-02.webp', ctx: `${kicker('shield', 'W-2 caregivers, not contractors')}<p class="care-ctx-l">Background-checked, insured and continuously trained by our leadership team.</p>` },
];
const photo = (v, i) => {
  // Figma crop: the image is 100% tall, W% wide and shifted L% left. Same picture at 568x866, and it keeps covering when the panel is taller.
  const st = v.crop ? ` style="aspect-ratio:${(v.crop[0] * 5.68).toFixed(2)}/866;left:${(v.crop[1] / (v.crop[0] - 100) * 100).toFixed(2)}%;transform:translateX(-${(v.crop[1] / (v.crop[0] - 100) * 100).toFixed(2)}%)"` : '';
  return `<div class="care-photo${v.map ? ' care-photo--map' : ''}${i ? '' : ' is-on'}" data-i="${i}" data-node-id="${v.node}"><img class="${v.crop ? 'care-photo-crop' : 'care-photo-cover'}" src="/v3/${v.photo}" alt=""${st}${i ? ' loading="lazy"' : ''}></div>`;
};

/* ---------- parts ---------- */
const head = (eyebrow, title, sub, { tag = 'h2', w, big, ok, id } = {}) => `<div class="care-hd">
        <p class="care-over${ok ? ' care-over--ok' : ''}">${esc(eyebrow)}</p>
        <${tag} class="serif care-h${big ? ' care-h--xl' : ''}" id="care-t${id}" tabindex="-1"${w ? ` style="width:${w}px"` : ''}>${esc(title)}</${tag}>
        ${sub ? `<p class="care-sub" id="care-d${id}">${esc(sub)}</p>` : ''}
      </div>`;
const badge = (icon, cls = '') => `<div class="care-badge${cls}">${img(icon, 30)}</div>`;
const arrow = `<i class="chip"><span class="ico"><img class="d" src="/v3/btn-arrow-up-right.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></i>`;
const primary = (label, attr) => `<button type="button" class="btn btn--primary" ${attr}><span>${esc(label)}</span>${arrow}</button>`;
const hintEnter = t => `<p class="care-hint">${esc(t)}${img('care-ico-enter.svg', 16)}</p>`;
const foot = (hint, label = 'Continue', attr = 'data-care-next') => `<div class="care-foot">
      <button type="button" class="care-back" data-care-back>${img('care-arrow-left.svg', 18)}<span>Back</span></button>
      <span class="care-spacer"></span>
      ${hint}
      ${primary(label, attr)}
    </div>`;
const err = (id, t) => `<p class="care-err" id="${id}" data-msg="${esc(t)}" hidden></p>`;
const key = k => `<kbd class="care-key" aria-hidden="true">${k}</kbd>`;
const tile = (name, o, i, wide) => `<label class="care-tile${wide ? ' care-tile--wide' : ''}" data-key="${'abcdef'[i]}">
            <input class="sr" type="radio" name="${name}" value="${esc(o[0])}">
            <span class="care-tile-ico">${img(o[1], 28)}</span>
            <span class="care-tile-t">${esc(o[0])}</span>
            ${key('ABCDEF'[i])}<span class="care-tile-ck">${img('care-check.svg', 16.8)}</span>
          </label>`;
const chip = (type, name, t, icon) => `<label class="care-chip"><input class="sr" type="${type}" name="${name}" value="${esc(t)}">${icon ? img(icon, 20) : ''}<span>${esc(t)}</span><i class="care-chip-ck">${img('care-check-sm.svg', 10.8)}</i></label>`;
const input = (id, label, attrs, error) => `<div class="care-field">
            <label class="care-label" for="care-${id}">${esc(label)}</label>
            <input class="care-input" id="care-${id}" name="${id}" ${attrs} required aria-describedby="care-${id}-err" data-rule="${id}">
            ${err(`care-${id}-err`, error)}
          </div>`;

/* ---------- steps ---------- */
const NEEDS = [
  ['Personal care', 'bath', [['Bathing', 'bathing'], ['Dressing', 'dressing'], ['Grooming & hygiene', 'grooming'], ['Toileting', 'toileting'], ['Feeding assistance', 'feeding']]],
  ['Mobility & health', 'activity', [['Transferring & mobility', 'transferring'], ['Hoyer lift usage', 'hoyer'], ['Medication reminders', 'medication'], ['Bedsore management', 'bedsore'], ['Colostomy bag changes', 'colostomy'], ['Post-surgery recovery', 'surgery'], ['Hospice support', 'hospice']]],
  ['Home & errands', 'home', [['Meal preparation', 'feeding'], ['Light housekeeping', 'housekeeping'], ['Errands & shopping', 'errands'], ['Transportation', 'transportation'], ['Appointment accompaniment', 'appointment']]],
  ['Companionship & wellbeing', 'coffee', [['Companionship', 'companionship'], ['Walks & light exercise', 'walks'], ['Respite care', 'respite'], ['Other', 'other']]],
];
const WHEN = [
  ['As soon as possible', 'Today or tomorrow. We prioritize urgent placements.', 'care-when-asap.svg'],
  ['Within 7 days', 'We can usually start care this week.', 'care-ico-calendar.svg'],
  ['Within 2 weeks', 'Time to plan a smooth transition.', 'care-when-2weeks.svg'],
  ['In a month or more', 'Planning ahead. We’ll keep you posted.', 'care-when-month.svg'],
];
const step = (i, node, label, body, cls = '') => `<section class="care-step${cls}" data-step="${i}" data-node-id="${node}" data-label="${esc(label)}" role="group" aria-labelledby="care-t${i}"${i ? ' hidden' : ''}>${body}
  </section>`;

const steps = [
  /* 00 Welcome */
  step(0, '967:5654', 'Free caregiver match|About 60 seconds', `
    <div class="care-q care-q--welcome">
      ${badge('care-ico-sparkles.svg')}
      ${head('Let’s get started', 'Let’s find the right caregiver for your family.', 'Answer a few quick questions and our Care Coordinators will match you with a vetted caregiver, based on 10+ compatibility factors.', { tag: 'h1', big: true, id: 0 }).replace('class="care-sub"', 'class="care-sub" style="width:576px"')}
      <div class="care-cta">${primary('Start my free match', 'data-care-next')}${hintEnter('or press Enter')}</div>
      <ul class="care-benefits">
        <li><i><img class="care-ben-clock" src="/v3/care-ben-clock.svg" alt=""></i>Only 60 seconds</li>
        <li><i><img class="care-ben-thumb" src="/v3/care-ben-thumb.svg" alt=""></i>Free, no obligation</li>
        <li><i><img class="care-ben-phone" src="/v3/care-ben-phone.svg" alt=""></i>We call within 24 hs</li>
      </ul>
    </div>
    <div class="care-trust">
      <span class="care-bbb" role="img" aria-label="BBB A+ Accredited Business"><img src="/v3/sheet-logos.png" alt=""></span>
      <div class="care-trust-i care-trust-i--inc"><i class="care-inc serif" aria-hidden="true">Inc.</i><p><b>2026 Inc. 5000 honoree</b><span>Fastest-growing private companies</span></p></div>
      <div class="care-trust-i care-trust-i--w2"><i class="care-w2" aria-hidden="true"><img src="/v3/care-w2-a.svg" alt=""><img src="/v3/care-w2-b.svg" alt=""><img src="/v3/care-w2-c.svg" alt=""><img src="/v3/care-w2-d.svg" alt=""></i><p><b>100% W-2 caregivers</b><span>Employees, not contractors</span></p></div>
    </div>`),

  /* 01 Who needs care */
  step(1, '967:5768', 'Your loved one', `
    <div class="care-q">
      ${head('Who needs care', 'Who are you looking for care for?', 'Choose one. We’ll tailor the next questions to them.', { id: 1 })}
      <fieldset class="care-set" data-req aria-describedby="care-who-err">
        <legend class="sr">Who are you looking for care for?</legend>
        <div class="care-tiles">
          ${[['Myself', 'care-who-myself.svg'], ['My parent', 'care-who-parent.svg'], ['My grandparent', 'care-who-grandparent.svg'], ['My spouse', 'care-ico-heart.svg'], ['My sibling', 'care-who-sibling.svg'], ['Someone else', 'care-who-someone.svg']].map((o, k) => tile('who', o, k)).join('\n          ')}
        </div>
        ${err('care-who-err', 'Please choose one option to continue.')}
      </fieldset>
    </div>
    ${foot(`<p class="care-hint">Auto-advances after you choose${img('care-hint-arrow.svg', 16)}</p>`)}`, ' care-step--auto'),

  /* 02 About them */
  step(2, '967:5815', 'Your loved one', `
    <div class="care-q">
      ${head('About your loved one', 'Tell us a little about your loved one.', 'This helps us match a caregiver they’ll feel comfortable with.', { w: 600, id: 2 })}
      <fieldset class="care-set" data-req aria-describedby="care-gender-err">
        <legend class="care-legend">Gender</legend>
        <div class="care-tiles care-tiles--row">
          ${[['Female', 'care-gender-female.svg'], ['Male', 'care-gender-male.svg']].map((o, k) => tile('gender', o, k, true)).join('\n          ')}
        </div>
        ${err('care-gender-err', 'Please choose one option to continue.')}
      </fieldset>
      <fieldset class="care-set" data-req aria-describedby="care-age-err">
        <legend class="care-legend">Age</legend>
        <div class="care-chips">
          ${['Under 45', '45–54', '55–64', '65–74', '75–84', '85 or older'].map(t => chip('radio', 'age', t)).join('\n          ')}
        </div>
        ${err('care-age-err', 'Please choose one option to continue.')}
      </fieldset>
    </div>
    ${foot(hintEnter('press Enter'))}`),

  /* 03 Daily needs */
  step(3, '967:5869', 'Care needs', `
    <div class="care-q">
      ${head('Daily activities', 'What does your loved one need help with?', 'Select all that apply. You can fine-tune this later with your Care Coordinator.', { w: 514, id: 3 })}
      <div class="care-groups" data-req-any aria-describedby="care-needs-err">
        ${NEEDS.map(([g, gi, list]) => `<fieldset class="care-set care-group">
          <legend class="care-glabel">${img(`care-g-${gi}.svg`, 16)}${esc(g)}</legend>
          <div class="care-chips">
            ${list.map(([t, ic]) => chip('checkbox', 'needs', t, `care-n-${ic}.svg`)).join('\n            ')}
          </div>
        </fieldset>`).join('\n        ')}
        ${err('care-needs-err', 'Please select at least one option to continue.')}
      </div>
    </div>
    ${foot(`<p class="care-hint" data-care-count aria-live="polite"><span>0 selected</span>${img('care-hint-check.svg', 16)}</p>`)}`),

  /* 04 Start date */
  step(4, '967:5951', 'Timing', `
    <div class="care-q">
      ${head('Start date', 'When would you like care to begin?', 'No commitment yet. This just helps us plan availability.', { w: 439, id: 4 })}
      <fieldset class="care-set" data-req aria-describedby="care-start-err">
        <legend class="sr">When would you like care to begin?</legend>
        <div class="care-rows">
          ${WHEN.map(([t, s, ic], k) => `<label class="care-row" data-key="${'abcd'[k]}">
            <input class="sr" type="radio" name="start" value="${esc(t)}">
            ${key('ABCD'[k])}
            <span class="care-row-ico">${img(ic, 24)}</span>
            <span class="care-row-t"><b>${esc(t)}</b><span>${esc(s)}</span></span>
            <i class="care-radio"><img src="/v3/care-radio-on.svg" alt="" width="24" height="24"></i>
          </label>`).join('\n          ')}
        </div>
        ${err('care-start-err', 'Please choose one option to continue.')}
      </fieldset>
      <p class="care-urgent"><i>${img('care-ico-phone.svg', 18)}</i><span>Hospital discharge, fall or surgery? <b>Call <a href="${TEL}">${PHONE}</a> for same-day placement.</b></span></p>
    </div>
    ${foot(`<p class="care-hint">Auto-advances after you choose${img('care-hint-arrow.svg', 16)}</p>`)}`, ' care-step--auto'),

  /* 05 Length of care */
  step(5, '967:6000', 'Timing', `
    <div class="care-q">
      ${badge('care-ico-calendar.svg')}
      ${head('Length of care', 'How long do you expect to need care?', 'An estimate is fine. Plans can change anytime.', { id: 5 })}
      <fieldset class="care-set" data-req aria-describedby="care-length-err">
        <legend class="sr">How long do you expect to need care?</legend>
        <div class="care-tiles care-tiles--2">
          ${[['1 week or less', 'care-len-week.svg'], ['Up to 1 month', 'care-len-month.svg'], ['1 to 6 months', 'care-len-6months.svg'], ['6 months or more', 'care-len-more.svg']].map((o, k) => tile('length', o, k, true)).join('\n          ')}
        </div>
        ${err('care-length-err', 'Please choose one option, or skip this step.')}
      </fieldset>
      <button type="button" class="care-link" data-care-skip>Not sure yet? Skip this, we’ll help you plan${img('care-link-arrow.svg', 16)}</button>
    </div>
    ${foot(`<p class="care-hint">Auto-advances after you choose${img('care-hint-arrow.svg', 16)}</p>`)}`, ' care-step--auto'),

  /* 06 ZIP code */
  step(6, '967:6050', 'Location', `
    <div class="care-q">
      ${head('Location', 'Where will your loved one receive care?', 'Enter the ZIP code and we’ll check caregiver availability nearby.', { w: 417, id: 6 })}
      ${input('zip', 'ZIP code where care is needed', 'type="text" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="e.g. 90064"', 'Please enter a 5-digit ZIP code.')}
      <p class="care-note" data-care-zipnote aria-live="polite" hidden>${img('care-check-circle.svg', 22)}<span><b>Great news!</b> We have caregivers available near <span data-care-zipcity>Pasadena, CA</span>.</span></p>
    </div>
    ${foot(hintEnter('press Enter'))}`),

  /* 07 Additional info */
  step(7, '967:6094', 'Optional', `
    <div class="care-q">
      ${head('Optional', 'Anything else we should know?', 'Health conditions, routines, hobbies, language or pets. Every detail helps us find the right match.', { id: 7 })}
      <label class="sr" for="care-notes">Additional information</label>
      <textarea class="care-textarea" id="care-notes" name="notes" placeholder="E.g. Mom has early-stage dementia, loves gardening and prefers a Spanish-speaking caregiver."></textarea>
      <fieldset class="care-set">
        <legend class="care-legend care-legend--12">Quick add</legend>
        <div class="care-chips">
          ${[['Dementia or Alzheimer’s', 'dementia'], ['Lives alone', 'alone'], ['Pets in the home', 'pets'], ['Spanish-speaking caregiver', 'spanish'], ['Overnight care', 'overnight'], ['Needs a driver', 'driver']].map(([t, ic]) => chip('checkbox', 'quick', t, `care-q-${ic}.svg`)).join('\n          ')}
        </div>
      </fieldset>
    </div>
    <div class="care-foot">
      <button type="button" class="care-back" data-care-back>${img('care-arrow-left.svg', 18)}<span>Back</span></button>
      <span class="care-spacer"></span>
      <button type="button" class="care-link" data-care-skip>Skip this step</button>
      ${primary('Continue', 'data-care-next')}
    </div>`),

  /* 08 Contact */
  step(8, '967:6143', 'Last step', `
    <div class="care-q">
      ${badge('care-ico-phone.svg')}
      ${head('Almost done', 'Where can Allen reach you?', 'Your free match is ready to start. We’ll call within 24 hours.', { id: 8 })}
      <div class="care-summary" data-care-summary>
        <b>Your request:</b>
        <span data-sum="who">${img('care-ico-users.svg', 16)}<span></span></span>
        <span data-sum="needs">${img('care-ico-heart.svg', 16)}<span></span></span>
        <span data-sum="start">${img('care-ico-calendar.svg', 16)}<span></span></span>
        <span data-sum="zip">${img('care-ico-map-pin.svg', 16)}<span></span></span>
        <button type="button" class="care-edit" data-care-edit>Edit<span class="sr"> your answers</span></button>
      </div>
      <div class="care-allen">
        <img src="/v3/care-avatar-allen.png" alt="" width="56" height="56">
        <p><b>Allen, Care Manager</b><span>I’ll personally review your request and help you find the right caregiver.</span></p>
      </div>
      <div class="care-fields">
        ${input('name', 'Your full name', 'type="text" autocomplete="name" placeholder="Jane Doe"', 'Please enter your full name.')}
        <div class="care-fields-row">
          ${input('phone', 'Phone number', 'type="tel" inputmode="tel" autocomplete="tel" placeholder="(555) 000-0000"', 'Please enter a 10-digit phone number.')}
          ${input('email', 'Email', 'type="email" autocomplete="email" placeholder="jane@email.com"', 'Please check your email address.')}
        </div>
      </div>
      <div class="care-consent">
        <input class="sr" type="checkbox" id="care-sms" name="sms">
        <label class="care-cb" for="care-sms"><i>${img('care-cb-check.svg', 16)}</i><span class="sr">Text me appointment reminders, follow-ups and updates.</span></label>
        <p>Text me appointment reminders, follow-ups and updates. Reply STOP to opt out, HELP for help. Msg &amp; data rates may apply. <a href="${LIVE}/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a> · <a href="${LIVE}/sms-terms" target="_blank" rel="noopener">SMS Terms</a></p>
      </div>
    </div>
    ${foot(`<p class="care-hint">Private &amp; secure${img('care-hint-lock.svg', 16)}</p>`, 'Get my free caregiver match', 'data-care-next data-care-submit')}`),

  /* 09 Thank you */
  step(9, '967:6246', 'Request received|All done', `
    <div class="care-q">
      <div class="care-badge care-badge--ok">${img('care-check-circle-30.svg', 30)}</div>
      ${head('Thank you', 'Your request is in. Here’s what happens next.', '', { big: true, ok: true, id: 9 })}
      <ol class="care-next">
        <li><i class="care-next-i care-next-i--on">${img('care-phone-white.svg', 22)}</i><p><b>Step 1 · A Care Coordinator calls you</b><span>Within 24 hours, or the same day for urgent situations.</span></p></li>
        <li><i class="care-next-i">${img('care-ico-video.svg', 22)}</i><p><b>Step 2 · Free assessment with Allen</b><span>In your home, or by FaceTime or Zoom.</span></p></li>
        <li><i class="care-next-i">${img('care-ico-users.svg', 22)}</i><p><b>Step 3 · Meet your matched caregiver</b><span>Selected with our 10-point compatibility framework.</span></p></li>
      </ol>
      <div class="care-cta">
        <a class="btn btn--phone" href="${TEL}"><i class="chip"><span class="ico"><img class="d" src="/v3/btn-phone.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-phone-hover.svg" alt="" width="18" height="18"></span></i><span>${PHONE}</span></a>
        <p class="care-sooner">Need care sooner? Call us now.</p>
      </div>
    </div>
    <div class="care-foot care-foot--empty"></div>`),
];

const body = `<section class="care" id="care-request" data-node-id="967:5593">
<div class="care-card" data-care>
  <aside class="care-visual">
    <div class="care-photos" aria-hidden="true">
      ${VISUALS.map(photo).join('\n      ')}
    </div>
    <a class="care-logo" href="/" aria-label="24 Hour Caregivers, home"><img src="/v3/19-logo-white.png" alt="24 Hour Caregivers" width="193.44" height="49.6"></a>
    <div class="care-ctxs">
      ${VISUALS.map((v, i) => `<div class="care-ctx${i ? '' : ' is-on'}" data-i="${i}"${i ? ' hidden' : ''}>
      ${v.ctx}
      </div>`).join('\n      ')}
    </div>
  </aside>
  <div class="care-panel">
    <i class="care-glow" aria-hidden="true"></i>
    <header class="care-head">
      <div class="care-top">
        <p class="care-stepno" data-care-stepno aria-live="polite"><b>Free caregiver match</b><span aria-hidden="true">·</span><span>About 60 seconds</span></p>
        <p class="care-help">${img('care-ico-phone.svg', 16)}<span>Questions?</span><a href="${TEL}">${PHONE}</a></p>
      </div>
      <div class="care-prog" role="progressbar" aria-label="Form progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i data-care-bar></i></div>
    </header>
    <form class="care-form" novalidate data-care-form>
      <p class="sr" role="alert" data-care-alert></p>
  ${steps.join('\n  ')}
    </form>
  </div>
</div>
</section>`;

export default {
  route: '/care-request',
  title: 'Request Care | 24 Hour Caregivers',
  desc: 'Answer a few quick questions and our Care Coordinators will match you with a vetted caregiver, based on 10+ compatibility factors.',
  header: false,
  footer: false,
  body,
};
