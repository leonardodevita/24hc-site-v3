// Location template · Pasadena, per the copy doc "FINAL_24HC Location Pages" (Pasadena tab, McKenzie, Dec 14).
// Order and copy follow the doc. The partials stay untouched because the Alhambra city page composes from them.
import { sec, esc } from '../../lib/compose.mjs';

const SERVICES = [
  ['24-Hour Home Care', 'Caregivers work 12-hour shifts so someone is awake day and night, or a live-in Caregiver stays in the home with scheduled rest. Available across Pasadena, including Bungalow Heaven, Madison Heights, and San Rafael.', '/services/24-hour-home-care', 1],
  ['Home Care & Companion Care', 'Help with meals, light housekeeping, medication reminders, and companionship, plus errands and rides along Lake Avenue and Colorado Boulevard.', '/services/home-care-and-companionship', 0],
  ['Dementia & Alzheimer’s Care', 'Caregivers who have cared for people with memory loss before keep routines steady, offer calm reassurance, and help prevent wandering.', '/services/dementia-and-alzheimers-care', 2],
  ['Post-Hospital Care', 'Nonmedical support at home after a stay at Huntington Health or another hospital, including help with walking, bathing, and rides to follow-up visits.', '/services/post-hospital-care', 4],
  ['Respite Care', 'Short-term or recurring relief, so family caregivers can rest, work, or travel while a Caregiver looks after their loved one.', '/services/respite-care', 3],
  ['Hospice Care', 'Bathing, repositioning, meals, and companionship at the bedside, while your loved one’s hospice team handles medical care.', '/services/hospice-care', 5],
];
const REVIEWS = [
  ['We had a real challenging time finding home care for our grandmother in Pasadena. Allen and his team were so involved in getting us set up and held our hand throughout the process. We’re eternally grateful.', 'George F.'],
  ['My experience has been great here, they have been so accommodating and efficient. They answered all my questions quickly. My grandma looks forward to their visits.', 'Ariana Z.'],
  ['I want to say thank you to Sara and the team for taking care of my aunt. I appreciate all of the hard work and attention. You guys did a great job in all respects. Keep up the good work!', 'Paul K.'],
];
const FAQS = [
  ['What Pasadena neighborhoods do you serve?', 'Our Caregivers serve all of Pasadena, along with Altadena, South Pasadena, San Marino, Sierra Madre, Arcadia, Monrovia, Alhambra, San Gabriel, Temple City, Rosemead, Monterey Park, Duarte, and the broader San Gabriel Valley. If you don’t see your city, call (866) 681-7778 to check availability for your loved one’s address.'],
  ['Do your Caregivers help with Alzheimer’s and dementia?', 'Yes. When your loved one has dementia, we match them with a Caregiver who has cared for people with memory loss before. Caregivers keep daily routines steady, offer calm reassurance when your loved one becomes confused, and supervise to help prevent wandering. If confusion is worse at night, overnight or 24-hour care can keep your loved one safe.'],
  ['How soon can care begin in Pasadena?', 'Care can often begin within 24 to 48 hours of your first call, depending on Caregiver availability in the Pasadena area. After an emergency such as a hospital discharge, we make every effort to move quickly and can start care as soon as possible.'],
  ['How much does a Pasadena Caregiver cost?', 'Our estimated hourly rates for care for one person at home are about $45 an hour for 6 to 7 hours a day, $39.50 an hour for 8 to 9 hours a day, and $42.50 an hour for 10 to 12 hours a day, overtime included. Live-in care is about $37 an hour ($888 a day). Actual rates depend on the schedule and level of care, and our Care Manager confirms your rate during the free consultation.'],
  ['What languages do your Caregivers speak besides English?', 'We have a diverse network of 10,000+ Caregivers, many of whom are bilingual. Tell us your loved one’s preferred language, and we will do our best to include it in your match.'],
  ['How do I know my Caregiver is trustworthy?', 'Every Caregiver is a W-2 employee of 24 Hour Caregivers. Each one passes a Live Scan fingerprint background check, is listed on California’s Home Care Aide Registry, and completes TB screening and health requirements. Allen, our owner and CEO, personally approves every new hire. You can look up any Caregiver on the registry at ccld.dss.ca.gov/hcsregistry.'],
  ['Can a Caregiver take my loved one to appointments at Huntington Health or other Pasadena providers?', 'Yes. Caregivers can drive your loved one to appointments at Huntington Health and other local providers, and help them get ready beforehand. Caregivers record each day’s care in a care journal kept in the home, so your family has notes to share with doctors. Our Caregivers provide nonmedical care only, so medical decisions stay with your loved one’s doctors and nurses.'],
  ['Does in-home care work with California’s IHSS program?', 'We are unable to accept IHSS (In-Home Supportive Services) funding, and Medicare does not pay for nonmedical home care. Many long-term care insurance policies do help pay for home care. Families can pay us and file with their insurer for reimbursement, or we can bill the insurer directly through an Assignment of Benefits when the insurer allows it.'],
  ['Can a Caregiver drive my loved one to Brookside Park, Brenner Park, or Central Park?', 'Yes. Transportation can be part of regular care, including outings to Pasadena parks, the Pasadena Senior Center, errands, and medical appointments. When a Caregiver uses their own car, we bill mileage at California’s standard rate. There is no mileage charge when they drive your loved one’s car. We do not offer one-time rides or transportation as a standalone service.'],
];
const CITIES = { A: ['Alhambra', 'Altadena', 'Arcadia'], D: ['Duarte'], M: ['Monrovia', 'Monterey Park'], R: ['Rosemead'], S: ['San Gabriel', 'San Marino', 'Sierra Madre', 'South Pasadena'], T: ['Temple City'] };
const group = l => `<div class="loc14-group"><h3 class="serif loc14-letter">${l}</h3><ul class="loc14-links">${CITIES[l].map(c => `<li><a class="loc14-city" href="${c === 'Alhambra' ? '/alhambra' : '#'}">${c}</a></li>`).join('')}</ul></div>`;
const col = ls => `<div class="loc14-col">${ls.map(group).join('')}</div>`;

export default {
  route: '/locations/pasadena',
  title: 'Pasadena Home Care Services | 24 Hour Caregivers',
  desc: 'Part-time, full-time, live-in, and 24-hour home care in Pasadena, Altadena, and South Pasadena. W-2, background-checked Caregivers. Free consultation.',
  body: () => [
    sec('pasadena/02-hero.html', $ => {
      $.text('.loc02-sub', 'Compassionate Caregivers for Pasadena seniors and adults with disabilities. Part-time, full-time, live-in, and 24-hour care at home, matched to your family through Caregiver Compatibility Matching.');
      $.text('.loc02-ctas .btn--primary span', 'Request Care');
      $.texts('.loc02-fact-k', ['Service area address', 'Care Team hours', 'Care availability', 'HCO license']);
      $.texts('.loc02-fact-v', [null, 'Monday through Friday', '24/7']).texts('.loc02-fact-s', [null, '9am to 5pm', 'Including nights, weekends, and holidays']);
    }),
    // Sections kept from the Figma frame (965:4149). They are not in the location copy doc; pending a decision.
    sec('pasadena/03-credibility.html'),
    sec('pasadena/04-aging.html', $ => {
      $.text('.loc04-stat-n', '17.4%').text('.loc04-stat-l', 'of Pasadena residents are 65 or older').text('.loc04-stat-s', 'Source: U.S. Census Bureau QuickFacts, 2025 estimates');
      $.text('.loc04-h2', 'Home Care for Older Adults in Pasadena');
      $.html('.loc04-body', `<strong>About 17.4% of Pasadena residents are 65 or older.</strong> <em>(Source: U.S. Census Bureau QuickFacts, Pasadena city, California, 2025 estimates)</em> ${esc('Home care lets an older adult stay in a familiar house and neighborhood instead of moving to assisted living. A Caregiver helps with the daily tasks that get harder with age or illness: meals, light housekeeping, bathing and dressing, medication reminders, and rides to appointments.')}`);
      $.remove('.loc04-tasks');
      $.text('.loc04-cta-s', 'Request Care to schedule your free consultation with our Care Manager.');
      $.text('.loc04-cta-btns .btn--primary span', 'Request Care').text('.loc04-cta-btns .btn--secondary span', 'Explore Services');
    }),
    sec('pasadena/05-video.html', $ => {
      $.texts('.loc05-n', ['19+', '5,000+', '4.9']).texts('.loc05-t', ['Years', 'Families', 'Star rating']).texts('.loc05-s', ['Family-owned since 2008', 'Served in California', 'On Google and Yelp']);
    }),
    sec('pasadena/06-why.html'),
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
    sec('pasadena/08z-local-resources.html'),
    sec('pasadena/08-steps.html'),
    sec('pasadena/09-spotlight.html'),
    sec('pasadena/10-reviews.html', $ => {
      REVIEWS.forEach(([q, n], i) => { $.text('.loc10-q', q, i).text('.loc10-name b', n, i).text('.loc10-avatar', n[0], i); });
      $.hrefs('.loc10-foot .btn', '/testimonials');
    }),
    sec('pasadena/11-office.html'),
    sec('pasadena/12-faq.html', $ => {
      $.text('.loc12-h2', 'Pasadena Home Care FAQs').count('.loc12-item', FAQS.length);
      FAQS.forEach(([q, a], i) => { $.text('.loc12-qt', q, i).text('.loc12-a p', a, i); });
    }),
    sec('pasadena/13-blog.html'),
    sec('pasadena/14z-join.html', $ => {
      $.text('.loc15b-h2', 'Become an In-Home Caregiver in Pasadena');
      $.text('.loc15b-p', 'Are you an experienced caregiver near Pasadena? Apply online, and our hiring team will email you when a position opens near your home.');
      $.remove('.loc15b-h3').remove('.loc15b-p', 1);
      $.text('.loc15b-ctas .btn span', 'Apply Now').hrefs('.loc15b-ctas .btn', '/caregiver-application');
    }),
    sec('pasadena/14-cities.html', $ => {
      $.text('.loc14-h2', 'Home Care Across Pasadena and the San Gabriel Valley').remove('.loc14-lead');
      $.html('.loc14-count', '<i aria-hidden="true"></i>12 nearby cities and neighborhoods');
      $.html('.loc14-dir', col(['A', 'D']) + col(['M', 'R']) + col(['S', 'T']));
    }),
    sec('pasadena/15-cta.html'),
  ].join('\n'),
};
