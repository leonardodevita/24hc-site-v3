// Caregiver Application · Multistep Form · V3. Figma 1100:2970 (nine 1440px screens: welcome, 7 steps, thank you).
// Same style and shell as the Care Request flow (v3/pages/care/page.mjs); same fields as the current /caregiver-application form.
// Behaviour in v3/js/care-form.js (data-care-app on the card switches the summary and the counter). Nothing is sent in the prototype.
import { shell, kit } from '../care/page.mjs';
const { esc, img, head, badge, primary, hintEnter, foot, err, tile, chip, input, step, ratings, kicker, TEL, PHONE, LIVE } = kit;

const VISUALS = [
  { node: '1100:3027', photo: 'care-photo-00.webp', crop: [286.81, 124.29], ctx: `${ratings}<p class="care-ctx-l">Serving California families since 2008.</p>` },
  { node: '1100:3140', photo: 'care-photo-01.webp', crop: [224.94, 47.5], ctx: `${kicker('dollar', 'Competitive pay')}<p class="care-ctx-t">Your pay reflects your experience and qualifications, along with each client’s care needs, location, and schedule.</p>` },
  { node: '1100:3243', photo: 'care-photo-03.webp', ctx: `${kicker('book', 'Ongoing training')}<p class="care-ctx-t">We have partnered with CareAcademy for more than 10 years to provide caregiver training and continuing education.</p>` },
  { node: '1100:3188', photo: 'care-photo-02.webp', crop: [266.5, 74.79], ctx: `${kicker('calendar', 'Flexible scheduling')}<p class="care-ctx-t">We offer full-time, part-time, overnight, and extended-hour assignments, and we work with you to find shifts that fit your availability.</p>` },
  { node: '1102:3474', photo: 'car-03-photo.jpg', ctx: `${kicker('users', 'Friendly working environment')}<p class="care-ctx-t">We are a family-owned agency that values its caregivers. We match you with clients based on your experience, availability, and personality.</p>` },
  { node: '1100:3427', photo: 'care-photo-06.png', crop: [117.45, 0.06], map: true, ctx: `${kicker('map-pin', 'Caregiver jobs across California')}<p class="care-ctx-t">We hire caregivers across our 16 California service areas and surrounding cities.</p>` },
  { node: '1100:3472', photo: 'care-photo-07.webp', ctx: `${kicker('heart', 'Join our team')}<p class="care-ctx-t">We are always looking for skilled and compassionate caregivers to join our team.</p>` },
  { node: '1100:3522', photo: 'care-photo-08.webp', ctx: `${ratings}<blockquote class="care-ctx-q">You will have ongoing support from our care management and scheduling teams.</blockquote>` },
  { node: '1100:3626', photo: 'care-photo-02.webp', crop: [266.5, 74.79], ctx: `${kicker('book', 'Ongoing training')}<p class="care-ctx-l">Our caregivers complete initial and annual training in topics such as dementia care, personal care, fall prevention, and infection control.</p>` },
];

const POSITIONS = ['Caregiver', 'Certified Nurse Assistant (CNA)', 'Home Health Aide (CHHA)', 'Licensed Vocational Nurse (LVN)', 'Registered Nurse (RN)', 'Medical Assistant', 'Office', 'Other'];
const CONDITIONS = ['Dementia', 'Heart Disease', 'Cancer', 'Diabetes', 'Arthritis', 'Catheter', 'Ostomy Bag', 'Alzheimer', 'COPD', 'Stroke', 'Congestive Heart Failure', 'Tube Feeding', 'Parkinson’s', 'Macular Degeneration', 'Other'];
const LANGUAGES = ['Arabic', 'Hebrew', 'Mandarin', 'English', 'Hindi', 'Spanish', 'Farsi', 'Italian', 'Russian', 'French', 'Tagalog', 'German', 'Korean', 'Ukrainian', 'Turkish', 'Other'];
const STATES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];
const ABBR = { California: 'CA' };

// Text field with its own rule (the Care Request helper ties the rule to the field name)
const field = (id, label, attrs, rule, error) => `<div class="care-field">
            <label class="care-label" for="care-${id}">${esc(label)}</label>
            <input class="care-input" id="care-${id}" name="${id}" ${attrs}${rule ? ` required aria-describedby="care-${id}-err" data-rule="${rule}"` : ''}>
            ${rule ? err(`care-${id}-err`, error) : ''}
          </div>`;
const chips = (legend, type, name, list, req, error) => `<fieldset class="care-set" ${req} aria-describedby="care-${name}-err">
        <legend class="care-legend">${esc(legend)}</legend>
        <div class="care-chips">
          ${list.map(t => chip(type, name, t)).join('\n          ')}
        </div>
        ${err(`care-${name}-err`, error)}
      </fieldset>`;

const steps = [
  /* 00 Welcome */
  step(0, '1100:3027', 'Employment Application|', `
    <div class="care-q care-q--welcome">
      ${badge('care-ico-sparkles.svg')}
      ${head('Caregiver application', 'Employment Application', 'Thank you for your interest in joining 24 Hour Caregivers. We are looking for experienced, compassionate caregivers across California.', { tag: 'h1', big: true, id: 0 })}
      <div class="care-cta">${primary('Start Application', 'data-care-next')}${hintEnter('or press Enter')}</div>
      <ul class="care-benefits">
        <li><i><img class="care-ben-clock" src="/v3/care-ben-clock.svg" alt=""></i>Competitive pay</li>
        <li><i><img class="care-ben-thumb" src="/v3/care-ben-thumb.svg" alt=""></i>Flexible scheduling</li>
        <li><i><img class="care-ben-phone" src="/v3/care-ben-phone.svg" alt=""></i>Ongoing training</li>
      </ul>
      <aside class="care-beware"><img src="/v3/bi-background-check.svg" alt="" width="32" height="32"><div><h3>Beware of fake job postings</h3><p>24 Hour Caregivers never asks applicants for payment, recruitment fees, or banking information before our formal hiring process. We do not hire for remote, data entry, or outside sales positions. If you receive a suspicious job offer or encounter a suspicious job posting, please call our main line to verify the information.</p></div></aside>
    </div>
    <div class="care-trust">
      <span class="care-bbb" role="img" aria-label="BBB A+ Accredited Business"><img src="/v3/sheet-logos.png" alt=""></span>
      <div class="care-trust-i care-trust-i--inc"><i class="care-inc serif" aria-hidden="true">Inc.</i><p><b>2026 Inc. 5000 honoree</b><span>Fastest-growing private companies</span></p></div>
      <div class="care-trust-i care-trust-i--w2"><i class="care-w2" aria-hidden="true"><img src="/v3/care-w2-a.svg" alt=""><img src="/v3/care-w2-b.svg" alt=""><img src="/v3/care-w2-c.svg" alt=""><img src="/v3/care-w2-d.svg" alt=""></i><p><b>100% W-2 caregivers</b><span>Employees, not contractors</span></p></div>
    </div>`),

  /* 01 Position */
  step(1, '1100:3140', 'Position', `
    <div class="care-q">
      ${head('Position applying for', 'What position are you applying for?', 'Choose your specialty to continue.', { id: 1 })}
      <fieldset class="care-set" data-req aria-describedby="care-position-err">
        <legend class="sr">What position are you applying for?</legend>
        <div class="care-tiles">
          ${POSITIONS.map((t, k) => tile('position', [t, 'care-who-myself.svg'], k)).join('\n          ')}
        </div>
        ${err('care-position-err', 'Please choose one option to continue.')}
      </fieldset>
    </div>
    ${foot(`<p class="care-hint">Auto-advances after you choose${img('care-hint-arrow.svg', 16)}</p>`)}`, ' care-step--auto'),

  /* 02 Experience */
  step(2, '1100:3243', 'Experience', `
    <div class="care-q">
      ${head('Relevant experience & skills', 'Tell us about your experience.', 'Select all the medical conditions you have experience with.', { id: 2 })}
      ${field('years', 'Years of Experience', 'type="text" inputmode="numeric" maxlength="2" placeholder="e.g. 3" data-autofocus', 'years', 'Please enter your years of experience as a number.')}
      <div class="care-groups">
        <fieldset class="care-set care-group">
          <legend class="care-glabel">${img('care-g-activity.svg', 16)}Medical conditions experience</legend>
          <div class="care-chips">
            ${CONDITIONS.map(t => chip('checkbox', 'conditions', t)).join('\n            ')}
          </div>
        </fieldset>
      </div>
    </div>
    ${foot(`<p class="care-hint" data-care-count aria-live="polite"><span>0 selected</span>${img('care-hint-check.svg', 16)}</p>`)}`),

  /* 03 Availability */
  step(3, '1100:3188', 'Availability', `
    <div class="care-q">
      ${head('Availability', 'Tell us about your availability.', 'Choose the options that fit your schedule.', { id: 3 })}
      ${chips('Live-in Availability', 'radio', 'livein', ['Yes', 'No'], 'data-req', 'Please choose one option to continue.')}
      ${chips('Do you drive?', 'radio', 'drive', ['Yes', 'No'], 'data-req', 'Please choose one option to continue.')}
      ${chips('Preferred shifts', 'checkbox', 'shift', ['Day Shift', 'Night Shift'], 'data-req-any', 'Please select at least one shift to continue.')}
    </div>
    ${foot(hintEnter('press Enter'))}`),

  /* 04 Personal details */
  step(4, '1102:3474', 'About you', `
    <div class="care-q">
      ${head('Personal details', 'Please share some details.', 'Select all the languages you speak.', { id: 4 })}
      ${chips('Languages Spoken', 'checkbox', 'languages', LANGUAGES, 'data-req-any', 'Please select at least one language to continue.')}
      <fieldset class="care-set" data-req aria-describedby="care-gender-err">
        <legend class="care-legend">Gender</legend>
        <div class="care-tiles care-tiles--row">
          ${[['Female', 'care-gender-female.svg'], ['Male', 'care-gender-male.svg']].map((o, k) => tile('gender', o, k, true)).join('\n          ')}
        </div>
        ${err('care-gender-err', 'Please choose one option to continue.')}
      </fieldset>
    </div>
    ${foot(hintEnter('press Enter'))}`),

  /* 05 Location */
  step(5, '1100:3427', 'Location', `
    <div class="care-q">
      ${head('Location', 'Where are you located?', 'Enter your current address.', { id: 5 })}
      <div class="care-fields">
        ${field('addr1', 'Address Line 1', 'type="text" autocomplete="address-line1" placeholder="Street address" data-autofocus', 'text', 'Please enter your street address.')}
        ${field('addr2', 'Address Line 2', 'type="text" autocomplete="address-line2" placeholder="Apt, suite, unit (optional)"')}
        <div class="care-fields-row care-fields-row--3">
          ${field('city', 'City', 'type="text" autocomplete="address-level2" placeholder="Los Angeles"', 'text', 'Please enter your city.')}
          <div class="care-field">
            <label class="care-label" for="care-state">State</label>
            <select class="care-input care-select" id="care-state" name="state" autocomplete="address-level1" required aria-describedby="care-state-err" data-rule="pick">
              ${STATES.map(st => `<option value="${ABBR[st] || st}"${st === 'California' ? ' selected' : ''}>${st}</option>`).join('')}
            </select>
            ${err('care-state-err', 'Please choose your state.')}
          </div>
          ${input('zip', 'Zip', 'type="text" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="90064"', 'Please enter a 5-digit ZIP code.')}
        </div>
      </div>
    </div>
    ${foot(hintEnter('press Enter'))}`),

  /* 06 Resume */
  step(6, '1100:3472', 'Resume', `
    <div class="care-q">
      ${head('Upload your resume', 'Upload your resume.', 'Max file size 2MB.', { id: 6 })}
      <label class="care-drop">
        <input class="sr" type="file" name="resume" accept=".pdf,.doc,.docx,.rtf,.txt,application/pdf" aria-describedby="care-resume-err">
        <span data-care-file>Select File to Upload</span>
      </label>
      ${err('care-resume-err', 'That file is over 2MB. Please choose a smaller file.')}
      <div class="care-field">
        <label class="care-legend" for="care-info">Additional Information</label>
        <textarea class="care-textarea" id="care-info" name="info" placeholder="Anything else you would like us to know (optional)"></textarea>
      </div>
    </div>
    <div class="care-foot">
      <button type="button" class="care-back" data-care-back>${img('care-arrow-left.svg', 18)}<span>Back</span></button>
      <span class="care-spacer"></span>
      <button type="button" class="care-link" data-care-skip>Skip this step</button>
      ${primary('Continue', 'data-care-next')}
    </div>`),

  /* 07 Contact */
  step(7, '1100:3522', 'Last step', `
    <div class="care-q">
      ${badge('care-ico-phone.svg')}
      ${head('Almost done', 'How can we reach you?', 'Our hiring team will email you when a position opens in your area.', { id: 7 })}
      <div class="care-summary" data-care-summary>
        <b>Your application:</b>
        <span data-sum="position">${img('care-ico-users.svg', 16)}<span></span></span>
        <span data-sum="conditions">${img('care-ico-heart.svg', 16)}<span></span></span>
        <span data-sum="shift">${img('care-ico-calendar.svg', 16)}<span></span></span>
        <span data-sum="place">${img('care-ico-map-pin.svg', 16)}<span></span></span>
        <button type="button" class="care-edit" data-care-edit>Edit<span class="sr"> your answers</span></button>
      </div>
      <div class="care-fields">
        ${input('name', 'Full Name', 'type="text" autocomplete="name" placeholder="Jane Doe" data-autofocus', 'Please enter your full name.')}
        <div class="care-fields-row">
          ${input('phone', 'Phone Number', 'type="tel" inputmode="tel" autocomplete="tel" placeholder="(555) 555-5555"', 'Please enter a 10-digit phone number.')}
          ${input('email', 'Valid Email Address', 'type="email" autocomplete="email" placeholder="jane@email.com"', 'Please check your email address.')}
        </div>
      </div>
      <div class="care-consent">
        <input class="sr" type="checkbox" id="care-sms" name="sms">
        <label class="care-cb" for="care-sms"><i>${img('care-cb-check.svg', 16)}</i><span class="sr">I consent to receive text messages from 24 Hour Caregivers.</span></label>
        <p>By checking this box, I consent to receive text messages related to Appointment reminders, Follow-up messages, and Updates from 24 Hour Caregivers. You can reply “STOP” at any time to opt-out. Message and data rates may apply. Message frequency may vary. Text HELP to (818) 826-2448 for assistance. For more information, please refer to our <a href="${LIVE}/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>, and <a href="${LIVE}/terms-of-use" target="_blank" rel="noopener">SMS Terms and Conditions</a></p>
      </div>
    </div>
    ${foot(`<p class="care-hint">Private &amp; secure${img('care-hint-lock.svg', 16)}</p>`, 'Submit Application', 'data-care-next data-care-submit')}`),

  /* 08 Thank you */
  step(8, '1100:3626', 'Application received|All done', `
    <div class="care-q">
      <div class="care-badge care-badge--ok">${img('care-check-circle-30.svg', 30)}</div>
      ${head('Thank you', 'Thank you for applying!', 'When a position opens in your area, our hiring team will email you the details. Applying does not guarantee a job or an immediate assignment.', { big: true, ok: true, id: 8 })}
      <div class="care-cta">
        <a class="btn btn--phone" href="${TEL}"><i class="chip"><span class="ico"><img class="d" src="/v3/btn-phone.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-phone-hover.svg" alt="" width="18" height="18"></span></i><span>${PHONE}</span></a>
        <p class="care-sooner">Questions about your application? Call us.</p>
      </div>
    </div>
    <div class="care-foot care-foot--empty"></div>`),
];

export default {
  route: '/caregiver-application',
  title: 'Employment Application | 24 Hour Caregivers',
  desc: 'Apply for a caregiver job with 24 Hour Caregivers. Full-time, part-time, overnight, and extended-hour assignments across California. Apply online.',
  header: false,
  footer: false,
  body: shell(VISUALS, steps, { id: 'caregiver-application', node: '1100:2970', attr: 'data-care-app', stepno: '<b>Employment Application</b>' }),
};
