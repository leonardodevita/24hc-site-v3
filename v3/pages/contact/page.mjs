// Contact Us. Asked for by Allen (2026-12-17): Westlake Village is the main corporate mailing address. The final copy is pending (McKenzie writes it on this prototype).
// Photo made with Magnific: assets/v3/d22-contact-office.webp. Styles: v3/css/zzzz-contact.css. Form behaviour: v3/js/contact.js (nothing is sent in the prototype).
import { esc, btn, btnPhone, crumbs, faq, faqRefs, areas, finalCta, TEL } from '../../lib/compose.mjs';

const MAP = 'https://www.google.com/maps/search/?api=1&query=2659+Townsgate+Rd+Ste+132+Westlake+Village+CA+91361';
const bi = (k, s = 34) => `<img src="/v3/bi-${k}.svg" alt="" width="${s}" height="${s}">`;
const field = (id, label, attrs, err) => `<div class="ct-field"><label for="ct-${id}">${label}</label><input id="ct-${id}" name="${id}" ${attrs} required aria-describedby="ct-${id}-err"><p class="ct-err" id="ct-${id}-err" data-msg="${err}" hidden></p></div>`;

const hero = `<section class="ct1" id="hero"><div class="frame ct1-in">
  <div class="ct1-copy">
    ${crumbs([['Home', '/'], ['Contact Us']])}
    <h1 class="serif ct1-h1">Talk to Our Care Team</h1>
    <p class="ct1-sub">When you call 24 Hour Caregivers, you reach our care team in California, not a franchise call center. Call, text, or send us a message, and we will get back to you within 24 hours.</p>
    <a class="serif ct1-num" href="${TEL}">(866) 681-7778</a>
    <p class="ct1-hrs">Monday through Friday, 9am to 5pm</p>
    <div class="ct1-cta">${btn('Request Care')}<a class="btn btn--secondary" href="#message"><span>Send a Message</span></a></div>
  </div>
  <figure class="ct1-photo"><img src="/v3/d22-contact-office.webp" alt="A Care Manager on a call at his desk, with a colleague beside him" width="1400" height="1050" fetchpriority="high"></figure>
</div></section>`;

const ways = `<section class="ct2" id="ways" aria-label="Ways to reach us"><div class="frame"><ul class="ct2-in">
  <li>${bi('consultation')}<h2>Call</h2><a href="${TEL}">(866) 681-7778</a><p>Speak with our Care Manager during office hours.</p></li>
  <li>${bi('claims')}<h2>Text</h2><a href="sms:+18188262448">(818) 826-2448</a><p>For quick questions and schedule updates.</p></li>
  <li>${bi('invoices')}<h2>Fax</h2><span>(818) 386-8005</span><p>For policy documents and medical forms.</p></li>
  <li>${bi('hourly')}<h2>After hours</h2><span>Leave a message</span><p>We will call you back as soon as we can.</p></li>
</ul></div></section>`;

const TOPICS = ['Starting care for a loved one', 'Care for a current client', 'Veterans Program', 'Long-term care insurance', 'Caregiver jobs', 'Something else'];
const office = `<section class="ct3 dk" id="message"><div class="frame ct3-in">
  <div class="ct3-l">
    <p class="ct-eyebrow">Corporate mailing address</p>
    <h2 class="serif ct3-h2">Westlake Village, California</h2>
    <address class="serif ct3-adr">2659 Townsgate Rd. Ste. 132<br>Westlake Village, CA 91361</address>
    <a class="btn btn--inverse" href="${MAP}" target="_blank" rel="noopener"><span>Get Directions</span><span class="ico"><img class="d" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-inv-hover.svg" alt="" width="18" height="18"></span></a>
    <dl class="ct3-facts"><div><dt>Office hours</dt><dd>Monday through Friday, 9am to 5pm</dd></div><div><dt>Visits</dt><dd>By appointment only</dd></div><div><dt>License</dt><dd>Home Care Organization, HCO #194700206</dd></div></dl>
    <p class="ct3-911">24 Hour Caregivers is not an emergency service. In an emergency, call 911.</p>
  </div>
  <div class="ct3-card" data-contact>
    <form novalidate>
      <h2 class="serif">Send Us a Message</h2>
      <div class="ct-row">${field('name', 'Full name', 'type="text" autocomplete="name" placeholder="Jane Doe"', 'Please enter your full name.')}${field('phone', 'Phone number', 'type="tel" inputmode="tel" autocomplete="tel" placeholder="(555) 555-5555"', 'Please enter a 10-digit phone number.')}</div>
      ${field('email', 'Email', 'type="email" autocomplete="email" placeholder="jane@email.com"', 'Please check your email address.')}
      <fieldset class="ct-topics"><legend>What can we help with?</legend>${TOPICS.map((t, i) => `<label><input type="radio" name="topic" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
      <div class="ct-field"><label for="ct-msg">Message</label><textarea id="ct-msg" name="message" rows="4" placeholder="Tell us a little about your situation (optional)"></textarea></div>
      <button class="btn btn--primary" type="submit"><span>Send Message</span><i class="chip"><span class="ico"><img class="d" src="/v3/btn-arrow-up-right.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></i></button>
      <p class="ct-note">Free and no obligation. We never share your information.</p>
    </form>
    <div class="ct-done" role="status" tabindex="-1" hidden><h2 class="serif">Thank you for your message.</h2><p>Our Care Manager will contact you soon. We return calls Monday through Friday, 9am to 5pm. If this is an emergency, please contact your local emergency services.</p>${btnPhone()}</div>
  </div>
</div></section>`;

const LINKS = [['Start care for a loved one', 'Answer a few questions, and we’ll call you within 24 hours.', '/care-request', 'Request Care'], ['Work with us', 'See open caregiver jobs across our 16 service areas.', '/careers', 'View Careers'], ['Use your insurance', 'Find out what your long-term care policy may cover.', '/long-term-care-insurance', 'See How It Works'], ['Veterans Program', 'Qualifying veterans receive 15% off eligible home care.', '/veterans-home-care-program', 'View the Program']];
const links = `<section class="ct4" id="more-ways"><div class="frame ct4-in"><h2 class="serif ct4-h2">Looking for Something Specific?</h2><ul>${LINKS.map(([t, d, h, l]) => `<li><h3 class="serif">${esc(t)}</h3><p>${esc(d)}</p><a class="vt-more" href="${h}"><span>${esc(l)}</span><img src="/v3/svc-ltc-arrow.svg" alt="" width="18" height="18"></a></li>`).join('')}</ul></div></section>`;

export default {
  route: '/contact-us',
  title: 'Contact Us | 24 Hour Caregivers',
  desc: 'Call (866) 681-7778 or send a message to the 24 Hour Caregivers care team, Monday through Friday, 9am to 5pm. Main office in Westlake Village, California.',
  body: () => [hero, ways, office, links,
    areas({ eyebrow: 'Service areas', h2: 'Caregivers in 16 California Service Areas', sub: 'Select the area nearest to your loved one to see the communities we serve there.' }),
    faq({ h2: 'Before You Reach Out', sub: 'What to expect when you contact our care team.', qs: faqRefs(['1.7', '1.6', '1.2', '6.5']), cls: 'ct6' }),
    finalCta({ sub: 'You don’t have to do this alone. Our care team is a phone call or a click away.' })].join('\n'),
};
