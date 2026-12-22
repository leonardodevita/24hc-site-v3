// Location template · Pasadena, per the copy doc "FINAL_24HC Location Pages" (Pasadena tab, McKenzie, Dec 22).
// Order and copy follow the doc. The partials stay untouched because the Alhambra city page composes from them.
import { sec, esc, btn, btnSecondary, vetBanner } from '../../lib/compose.mjs';

const SERVICES = [
  ['24-Hour & Live-In Home Care', 'With 24-hour care, caregivers work 12-hour shifts, so someone is awake day and night. With live-in care, one caregiver stays in the home and has scheduled rest. Both are available across Pasadena, including Bungalow Heaven, Madison Heights, and San Rafael.', '/services/24-hour-home-care', 1],
  ['Home Care & Companion Care', 'Help with meals, light housekeeping, medication reminders, and companionship, plus errands and rides along Lake Avenue and Colorado Boulevard.', '/services/home-care-and-companionship', 0],
  ['Dementia & Alzheimer’s Care', 'Caregivers who have cared for people with memory loss before keep routines steady, offer calm reassurance, and help prevent wandering.', '/services/dementia-and-alzheimers-care', 2],
  ['Post-Hospital Care', 'Nonmedical support at home after a stay at Huntington Health or another hospital, including help with walking, bathing, and rides to follow-up visits.', '/services/post-hospital-care', 4],
  ['Respite Care', 'Short-term or recurring relief, so family caregivers can rest, work, or travel while a caregiver looks after their loved one.', '/services/respite-care', 3],
  ['Hospice Care', 'Bathing, grooming, repositioning, meals, and companionship, while your loved one’s hospice team handles medical care.', '/services/hospice-care', 5],
];
const REVIEWS = [
  ['We had a real challenging time finding home care for our grandmother in Pasadena. Allen and his team were so involved in getting us set up and held our hand throughout the process. We’re eternally grateful.', 'George F.'],
  ['My experience has been great here, they have been so accommodating and efficient. They answered all my questions quickly. My grandma looks forward to their visits.', 'Ariana Z.'],
  ['I want to say thank you to Sara and the team for taking care of my aunt. I appreciate all of the hard work and attention. You guys did a great job in all respects. Keep up the good work!', 'Paul K.'],
];
const FAQS = [
  ['What Pasadena neighborhoods do you serve?', '<p>Our caregivers serve all of Pasadena, along with Altadena, South Pasadena, San Marino, Sierra Madre, Arcadia, Monrovia, Alhambra, San Gabriel, Temple City, Rosemead, Monterey Park, Duarte, and the broader San Gabriel Valley. If you don’t see your city, call (866) 681-7778 to check availability for your loved one’s address.</p>'],
  ['Do your caregivers help with Alzheimer’s and dementia?', '<p>Yes. When your loved one has dementia, we match them with a caregiver who has cared for people with memory loss before. Caregivers keep daily routines steady, offer calm reassurance when your loved one becomes confused, and supervise to help prevent wandering. If confusion is worse at night, overnight or 24-hour care can keep your loved one safe.</p><p class="faq-more"><a class="np-link" href="/services/dementia-and-alzheimers-care">Explore Dementia &amp; Alzheimer’s Care <span aria-hidden="true">→</span></a></p>'],
  ['Do you provide 24-hour care in Pasadena?', '<p>Yes. A team of caregivers works 12-hour shifts, so someone is awake and alert day and night. If your loved one usually sleeps through the night, live-in care may be a better fit. With live-in care, one caregiver stays in the home with a private room and scheduled rest periods.</p><p class="faq-more"><a class="np-link" href="/services/24-hour-home-care">Explore 24-Hour Home Care <span aria-hidden="true">→</span></a></p>'],
  ['How soon can care begin in Pasadena?', '<p>Care can often begin within 24 to 48 hours of your first call, depending on caregiver availability in the Pasadena area. After an emergency such as a hospital discharge, we make every effort to move quickly and can start care as soon as possible.</p>'],
  ['How much does a Pasadena caregiver cost?', '<p>Our estimated hourly rates for care for one person at home are about $45 an hour for 6 to 7 hours a day, $39.50 an hour for 8 to 9 hours a day, and $42.50 an hour for 10 to 12 hours a day, overtime included. Live-in care is about $37 an hour ($888 a day). Rates are estimates and may vary by location, caregiver availability, scheduling requirements, and individual care needs. Our Care Manager confirms your rate during the free consultation.</p>'],
  ['Is there a minimum number of hours?', '<p>Our minimums depend on caregiver availability and the level of care your loved one needs. In most areas, we recommend eight-hour shifts, five days a week. Shorter schedules may be available. Our care team will discuss your options during the free consultation.</p>'],
  ['What languages do your caregivers speak besides English?', '<p>We have a diverse network of 10,000+ caregivers, many of whom are bilingual. Tell us your loved one’s preferred language, and we will do our best to include it in your match.</p>'],
  ['Are your Pasadena caregivers employees or contractors?', '<p>Every caregiver is a W-2 employee of 24 Hour Caregivers. We handle payroll, taxes, workers’ compensation, and liability insurance, so your family never has to act as an employer.</p>'],
  ['How do I know my caregiver is trustworthy?', '<p>Every caregiver is a W-2 employee of 24 Hour Caregivers. Each one passes a Live Scan fingerprint background check, is listed on California’s Home Care Aide Registry, and completes TB screening and health requirements. Allen, our owner and CEO, personally approves every new hire. You can look up any caregiver on the registry at <a class="np-link" href="https://ccld.dss.ca.gov/hcsregistry/" target="_blank" rel="noopener">ccld.dss.ca.gov/hcsregistry</a>.</p>'],
  ['Can a caregiver take my loved one to appointments at Huntington Health or other Pasadena providers?', '<p>Yes. Caregivers can drive your loved one to appointments at Huntington Health and other local providers, and help them get ready beforehand. Caregivers record each day’s care in a care journal kept in the home, so your family has notes to share with doctors. Our caregivers provide nonmedical care only, so medical decisions stay with your loved one’s doctors and nurses.</p>'],
  ['Does long-term care insurance cover home care in Pasadena?', '<p>Many long-term care insurance policies help pay for nonmedical home care, but coverage depends on your policy. Families can pay us and file with their insurer for reimbursement. When the insurer allows it, we can also bill the insurer directly through an Assignment of Benefits.</p><p class="faq-more"><a class="np-link" href="/long-term-care-insurance">Explore Long-Term Care Insurance <span aria-hidden="true">→</span></a></p>'],
  ['Does in-home care work with California’s IHSS program?', '<p>We are unable to accept IHSS (In-Home Supportive Services) funding, and Medicare generally does not cover ongoing nonmedical home care. Families typically pay privately or use qualifying long-term care insurance benefits.</p>'],
  ['Can a caregiver drive my loved one to Brookside Park, Brenner Park, or Central Park?', '<p>Yes. Transportation can be part of regular care, including outings to Pasadena parks, the Pasadena Senior Center, errands, and medical appointments. When a caregiver uses their personal vehicle, an applicable mileage charge may apply. Transportation is not offered as a standalone service.</p>'],
];
const STEPS = [
  ['Get in Touch', 'Fast response', 'Complete the Care Request form, and our team will reply within a day. For immediate help, call (866) 681-7778, Monday through Friday, 9am to 5pm.'],
  ['Speak to an Expert', 'Phone or zoom', 'Allen, our owner and Care Manager, reviews your loved one’s needs and preferred schedule. Most consultations happen by phone or Zoom, and they are always free.'],
  ['Meet Your Caregiver', 'Compatibility matching', 'We match your loved one with the caregiver who best fits their needs and personality. You can request a meet-and-greet before care begins.'],
  ['Begin Service', 'Simple agreement', 'You sign a service agreement, and your caregiver starts on the arranged schedule. You will have their cell phone number to coordinate changes.'],
  ['Care on Your Terms', 'No commitment', 'Add hours, reduce them, or end care with 24 hours’ notice.'],
];
const WHY = [
  ['matching', 'Caregiver Compatibility Matching', 'We match your loved one with a caregiver based on care needs, mobility, personality, language, culture, gender preference, interests, and schedule.'],
  ['agreement', 'No Commitment', 'Change or stop care at any time. We ask for 24 hours’ notice so we can update your caregiver’s schedule.'],
  ['employee-badge', 'Professional Caregivers', 'Every caregiver is our employee and is listed on California’s Home Care Aide Registry. We handle payroll, taxes, workers’ compensation, and liability insurance.'],
  ['local-office', 'Care Across the San Gabriel Valley', 'Our caregivers serve all of Pasadena and nearby communities, from Altadena to Monterey Park.'],
];
const JOBS = [
  ['Competitive Pay', 'W-2 employment, competitive pay, paid sick leave, and mileage reimbursement for qualifying work travel.'],
  ['Ongoing Training', 'CareAcademy courses in dementia care, personal care, fall prevention, infection control, and emergency procedures.'],
  ['Flexible Schedule', 'Full-time, part-time, overnight, and extended-hour assignments in and around Pasadena.'],
];
const GUIDES = [
  ['16-article-chf.webp', 'Pasadena', 'Grand Opening in Pasadena: Now Serving Local Seniors and Families', 'Home care support for older adults in Pasadena and the San Gabriel Valley.', 'Aug 12, 2026'],
  ['16-article-wandering.webp', 'Home care', 'Signs Your Parent Should No Longer Live Alone', 'Changes at home that suggest your parent needs more support.', 'Jun 26, 2026'],
  ['16-article-copd.webp', 'Home care', 'How to Choose a Home Care Agency: Essential Questions Every Family Should Ask', 'Questions to ask when you compare home care agencies.', 'May 20, 2026'],
];
const CITIES = { A: ['Alhambra', 'Altadena', 'Arcadia'], D: ['Duarte'], M: ['Monrovia', 'Monterey Park'], R: ['Rosemead'], S: ['San Gabriel', 'San Marino', 'Sierra Madre', 'South Pasadena'], T: ['Temple City'] };
const group = l => `<div class="loc14-group"><h3 class="serif loc14-letter">${l}</h3><ul class="loc14-links">${CITIES[l].map(c => `<li><a class="loc14-city" ${c === 'Alhambra' ? 'href="/alhambra"' : 'href="#" data-tbd'}>${c}</a></li>`).join('')}</ul></div>`;
const col = ls => `<div class="loc14-col">${ls.map(group).join('')}</div>`;

export default {
  route: '/locations/pasadena',
  title: 'Home Care in Pasadena, CA | 24 Hour Caregivers',
  desc: 'Compassionate home care in Pasadena, CA from professional caregivers. Companion, dementia, and 24-hour care with no commitment. Request a free consultation.',
  local: { name: '24 Hour Caregivers Pasadena', street: '260 S Los Robles Ave, Suite 321', city: 'Pasadena', zip: '91101', areas: ['Pasadena', ...Object.values(CITIES).flat()] },
  body: () => [
    sec('pasadena/02-hero.html', $ => {
      $.text('h1', 'Home Care in Pasadena, CA');
      $.text('.loc02-sub', 'Since 2008, our family-owned agency has helped seniors and adults with disabilities live safely at home. Our caregivers provide companionship, personal care, dementia care, and 24-hour home care in Pasadena and across the San Gabriel Valley.');
      $.text('.loc02-ctas .btn--primary span', 'Request Care');
      $.texts('.loc02-fact-k', ['Service area address', 'Office hours', 'Care availability', 'HCO license']);
      $.texts('.loc02-fact-v', [null, 'Monday through Friday', '24/7']).texts('.loc02-fact-s', [null, '9am to 5pm', 'Including nights, weekends, and holidays', 'State of California']);
    }),
    sec('pasadena/04-aging.html', $ => {
      $.text('.loc04-stat-n', '17.4%').text('.loc04-stat-l', 'of Pasadena residents are 65 or older').text('.loc04-stat-s', 'Source: U.S. Census Bureau QuickFacts, 2025 estimates');
      $.text('.loc04-h2', 'Home Care for Older Adults in Pasadena');
      $.html('.loc04-body', `<strong>About 17.4% of Pasadena residents are 65 or older.</strong> <em><a href="https://www.census.gov/quickfacts/pasadenacitycalifornia" target="_blank" rel="noopener">(Source: U.S. Census Bureau QuickFacts, Pasadena city, California, 2025 estimates)</a></em> ${esc('Home care lets an older adult stay in a familiar house and neighborhood instead of moving to assisted living. A caregiver helps with the daily tasks that get harder with age or illness: meals, light housekeeping, bathing and dressing, medication reminders, and rides to appointments.')}`);
      $.remove('.loc04-tasks');
      $.text('.loc04-cta-s', 'Request Care to schedule your free consultation with our Care Manager.');
      $.text('.loc04-cta-btns .btn--primary span', 'Request Care').text('.loc04-cta-btns .btn--secondary span', 'Explore Services');
    }),
    // The strip of four figures sits just above the video and replaces the credibility bar
    sec('pasadena/05-video.html', $ => {
      $.one('.loc05-video').removeAttribute('data-fit');
      $.cls('loc05--strip').count('.loc05-stat', 4).text('.loc05-h2', 'Meet the Family Behind 24 Hour Caregivers');
      $.texts('.loc05-n', ['19+', '5,000+', '4.9', '2026']).texts('.loc05-t', ['Years', 'Families', 'Star Rating', 'Inc. 5000 Honoree']).texts('.loc05-s', ['Family-owned since 2008', 'Served in California', 'On Google and Yelp', 'Fastest-growing private companies']);
    }),
    sec('pasadena/07-services.html', $ => {
      $.text('.loc07-sub', 'Our Care Manager can help you choose the right care for your family.');
      $.text('.loc07-actions .btn--primary span', 'Request Care').text('.loc07-actions .btn--inverse span', 'Explore Services');
      const icons = $.all('.loc07-ico').map(n => n.innerHTML);
      $.remove('.loc07-checks');
      SERVICES.forEach(([t, d, href, ico], i) => {
        $.text('.loc07-t', t, i).text('.loc07-d', d, i).attr('.loc07-link', 'href', href, i).text('.loc07-link span', `Learn more about ${t}`, i);
        $.all('.loc07-ico')[i].set_content(icons[ico]);
      });
    }),
    sec('pasadena/06-why.html', $ => {
      $.cls('loc06--new').text('.loc06-h2', 'Family-Owned Home Care for Pasadena').text('.loc06-sub', 'We screen, train, pay, and insure every caregiver ourselves, so your family can focus less on logistics and more on quality time.');
      $.remove('.loc06-fig');
      WHY.forEach(([ico, t, d], i) => { $.attr('.loc06-ico img', 'src', `/v3/bi-${ico}.svg`, i).text('.loc06-t', t, i).text('.loc06-d', d, i); });
      $.all('.loc06-t, .loc06-d').forEach(e => e.removeAttribute('style'));
    }),
    sec('pasadena/08-steps.html', $ => {
      $.cls('loc08--five').text('.loc08-eyebrow', 'Getting started').text('.loc08-h2', 'Steps to Begin Home Care in Pasadena').text('.loc08-sub', 'Care can often begin within 24 to 48 hours of your first call, depending on caregiver availability in the Pasadena area.');
      $.text('.loc08-ctas .btn--primary span', 'Request Care').text('.loc08-ctas .btn--phone > span', '(866) 681-7778').count('.loc08-step', 5);
      STEPS.forEach(([t, tag, d], i) => { $.text('.loc08-num', String(i + 1), i).text('.loc08-t', t, i).text('.loc08-d', d, i).before('.loc08-t', `<p class="loc08-tag">${esc(tag)}</p>`, i); });
    }),
    sec('pasadena/08z-local-resources.html', $ => { $.remove('.loc09r-side .btn'); }),
    sec('pasadena/10-reviews.html', $ => {
      $.text('.loc10-sub', 'Pasadena families share what care from 24 Hour Caregivers has meant to them.');
      REVIEWS.forEach(([q, n], i) => { $.text('.loc10-q', q, i).text('.loc10-name b', n, i).text('.loc10-avatar', n[0], i); });
      $.all('.loc10-name span').forEach(e => e.set_content('Pasadena, CA'));
      $.hrefs('.loc10-foot .btn', '/testimonials');
    }),
    vetBanner('Qualifying veterans in Pasadena receive a 15% discount on eligible home care services. This is an independent offer created by our team at 24 Hour Caregivers, which is not affiliated with the U.S. Department of Veterans Affairs.'),
    sec('pasadena/12-faq.html', $ => {
      $.text('.loc12-h2', 'Pasadena Home Care FAQs').text('.loc12-sub', 'Answers on cost, timing, languages, and how we screen every caregiver.').count('.loc12-item', FAQS.length);
      $.text('.loc12-help-p', 'Call our care team at (866)\u00a0681\u20117778, Monday through Friday, 9am to 5pm.').append('.loc12-help', btn('Request Care'));
      FAQS.forEach(([q, a], i) => {
        const it = $.all('.loc12-item')[i], b = it.querySelector('.loc12-btn'), p = it.querySelector('[role="region"]');
        b.setAttribute('id', `loc12-q${i + 1}`); b.setAttribute('aria-controls', `loc12-a${i + 1}`); p.setAttribute('id', `loc12-a${i + 1}`); p.setAttribute('aria-labelledby', `loc12-q${i + 1}`);
        $.text('.loc12-qt', q, i).html('.loc12-a', a, i);
      });
    }),
    sec('pasadena/13-blog.html', $ => {
      $.text('.loc13-h2', 'Helpful Guides for Pasadena Families').text('.loc13-sub', 'Local news and practical advice from the 24 Hour Caregivers blog.').text('.loc13-top .btn > span', 'See More Articles');
      GUIDES.forEach(([img, tag, t, d, date], i) => { $.attr('.loc13-img img', 'src', '/v3/' + img, i).text('.loc13-tag', tag, i).text('.loc13-title', t, i).text('.loc13-desc', d, i).text('.loc13-meta time', date, i); });
    }),
    sec('pasadena/14z-join.html', $ => {
      $.text('.loc15b-eyebrow', 'Join our team').text('.loc15b-h2', 'Become an In-Home Caregiver in Pasadena');
      $.text('.loc15b-p', 'View caregiver jobs in Pasadena and across the San Gabriel Valley. Apply online, and our hiring team will email you when a position opens near your home.');
      $.remove('.loc15b-h3').remove('.loc15b-p', 1);
      $.html('.loc15b-ctas', btn('View Pasadena Caregiver Jobs', '#').replace('href="#"', 'href="#" data-tbd') + btnSecondary('Apply Now', '/caregiver-application'));
      JOBS.forEach(([t, d], i) => { $.text('.loc15b-t', t, i).text('.loc15b-d', d, i); });
    }),
    sec('pasadena/14-cities.html', $ => {
      $.text('.loc14-h2', 'Home Care Across Pasadena and the San Gabriel Valley').remove('.loc14-lead');
      $.html('.loc14-count', '<i aria-hidden="true"></i>12 nearby cities and neighborhoods');
      $.html('.loc14-dir', col(['A', 'D']) + col(['M', 'R']) + col(['S', 'T']));
    }),
    sec('pasadena/15-cta.html', $ => {
      $.text('.loc15-h2', 'Begin Care in Pasadena Today').text('.loc15-sub', 'Tell us about your situation, and our care team will call you within 24 hours.');
      $.text('.loc15-t', 'Call Our Office').text('.loc15-call-p', 'Talk to our Care Manager, Monday through Friday, 9am to 5pm.');
      $.after('.loc15-paths', '<p class="hub11-note">Free consultation. No commitment. You pay nothing until you sign a service agreement.</p>');
    }),
  ].join('\n'),
};
