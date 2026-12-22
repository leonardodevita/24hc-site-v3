import { sec, darkHero, faq, faqRefs, finalCta, testimonials, areas, btnPhone, btnInverse, photo, esc, REVIEWS, TEL } from '../../lib/compose.mjs';
import { AREAS } from '../../lib/areas.mjs';
import { FAQS } from '../../lib/faqs-1217.mjs';


export default {
  route: '/service-areas',
  title: 'Home Care Service Areas in California | 24 Hour Caregivers',
  desc: 'Find in-home care near you. Our caregivers serve families in 16 service areas across California, from Santa Rosa to San Diego. Request a free consultation.',
  body: () => [
    darkHero({ crumbs: [['Home', '/'], ['Service Areas']], h1: 'Serving Communities Across California', sub: 'Our caregivers work with families across California, from Santa Rosa to San Diego. Begin your Care Request to get matched to a caregiver in your area.', btn: 'Request Care' }),
    areas({ id: 'find-your-area', eyebrow: 'Find your service area', h2: 'Find Home Care in Your Neighborhood', sub: 'Select your service area to learn more about home care near you.', noButton: true, light: true, view: city => `View ${city} Home Care →`,
      meta: city => AREAS[city] ? `<span class="np-area-addr">${esc(AREAS[city].addr)}</span><span class="np-area-served">Communities served: ${esc(AREAS[city].served)}</span>` : '',
      note: `Service Area addresses do not accept walk-in visits. Call <a href="${TEL}">(866) 681-7778</a> to speak with our care team.` }),
    photo('12-photo-together.webp', 'A caregiver and a client sitting together by the pool of a California home', '50% 55%'),
    sec('_legacy/car07-requirements.html', $ => {
      $.id('local-care').cls('np-alt').text('.why00-eyebrow', 'Local care').text('.car07-copy h2', 'Caring for California Communities Since 2008').text('.why00-lead', 'Join the thousands of other families who have trusted 24 Hour Caregivers with their loved one’s home care needs.').text('.car07-copy .btn', 'Request Care').hrefs('.car07-copy .btn', '/care-request')
        .text('.car07-card h3', 'Don’t see your city?').remove('.car07-list').append('.car07-card', `<p class="np-cardp">Our caregivers may still be able to serve your area. Call our care team to check availability.</p>${btnPhone()}`);
    }),
    sec('home/06-services.html', $ => { $.text('.s06-eyebrow', 'Our services').text('.s06-title', 'Services Available in Every Area').remove('.s06-sub')
        .texts('.s06-desc', ['Caregivers can either live in the home with an overnight rest period, or work in shifts so someone is awake and alert day and night.', 'Help with daily living, personal care, and companionship, on a part- or full-time schedule.', 'Caregivers experienced with memory loss, who keep routines steady and help navigate changing behavior.', 'Support transitioning to living safely at home after a hospital stay, surgery, or fall.', 'Short-term or recurring relief for family caregivers in need of time away from caregiving responsibilities.', 'Comfort and help with daily nonmedical needs, so the family can enjoy their quality time together.']);
      const inc = [['Overnight supervision', 'Personal care', 'Mobility and transfers', 'Meal preparation', 'Medication reminders', 'Errands and transportation'], ['Light housekeeping', 'Meal preparation', 'Errands and groceries', 'Transportation', 'Medication reminders', 'Personal care'], ['Daily routine support', 'Wandering prevention', 'Personal care', 'Meals and hydration', 'Medication reminders', 'Family updates'], ['Mobility and fall prevention', 'Personal care', 'Medication reminders', 'Meal preparation', 'Rides to follow-up visits', 'Family updates'], ['Continuity of routine', 'Companionship', 'Light housekeeping', 'Meal preparation', 'Medication reminders', 'Flexible scheduling'], ['Comfort and companionship', 'Personal care', 'Transfers and repositioning', 'Meals and hydration', 'Medication reminders', 'Family communication']];
      $.all('.s06-panel').forEach((pn, i) => { const its = pn.querySelectorAll('.s06-item'); if (its.length === 6) its.forEach((it, k) => it.querySelector('span:last-child').set_content(esc(inc[i][k]))); else throw new Error('service-areas: unexpected Includes list in panel ' + i); });
      $.after('.s06-panels', `<div class="sa-all">${btnInverse('Explore All Services', '/services')}</div>`); }),
    testimonials({ h2: 'Kind Words for 24 Hour Caregivers', sub: 'Families from Santa Rosa to San Diego share their experience with our caregivers.', items: REVIEWS['/service-areas'], href: '/testimonials' }),
    faq({ dark: true, h2: 'Questions About Our Service Areas', sub: 'Answers to common questions about where our caregivers serve.', help: 'Call our care team at (866) 681-7778, Monday through Friday, 9am to 5pm.', qs: [FAQS['6.4']] }),
    finalCta({ title: 'Call our Care Manager', agreement: 'a', sub: 'Tell us where your loved one lives, and our care team will match them with a caregiver nearby.' }),
  ].join('\n'),
};
