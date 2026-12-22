import { parse } from 'node-html-parser';
import { sec, darkHero, faq, faqRefs, finalCta, testimonials, areas, btnPhone, photo, esc, REVIEWS, TEL } from '../../lib/compose.mjs';
import { AREAS } from '../../lib/areas.mjs';
import { FAQS } from '../../lib/faqs-1217.mjs';

const btnInverse = (label, href) => `<a class="btn btn--inverse" href="${href}"><span>${esc(label)}</span><span class="ico"><img class="d" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-inv-hover.svg" alt="" width="18" height="18"></span></a>`;

// City picker (Figma 1015:3559): on desktop a two-column list of the 16 areas with the card of the selected one below it,
// beside a map of the same height with one pin per area. Below 1024px all the cards stay visible and the picker is hidden.
// Pin positions are the tip minus 14/36px on the 584x848 artboard. The last four are placed from their coordinates.
const PINS = { 'Thousand Oaks': [289, 592], 'Los Angeles': [319, 600], 'Pasadena': [335, 588], 'San Diego': [383.5, 674.3], 'Palm Desert': [423.5, 614.2], 'Orange County': [344, 616], 'Sherman Oaks': [305, 585], 'Santa Clarita Valley': [307, 567], 'Redondo Beach': [313, 618], 'Fresno': [239.9, 424.6], 'Santa Rosa': [92.6, 313], 'Bakersfield': [280.5, 511.8], 'Beverly Hills': [304, 603], 'San Bernardino': [373.2, 591.3], 'Antelope Valley': [327, 554], 'Long Beach': [328, 618] };
// Greater Los Angeles: small pins, nudged up to 11px on the artboard so that every one can be seen and clicked.
const NEAR = new Set(['Thousand Oaks', 'Los Angeles', 'Pasadena', 'Orange County', 'Sherman Oaks', 'Santa Clarita Valley', 'Redondo Beach', 'Beverly Hills', 'Long Beach', 'Antelope Valley']);
const picker = html => {
  const r = parse(html), slug = c => 'area-' + c.toLowerCase().replace(/\s+/g, '-');
  const cards = r.querySelectorAll('.hub10-area'), cities = cards.map(a => a.querySelector('.hub10-city').text.trim());
  cities.forEach((c, i) => { if (!PINS[c]) throw new Error('service-areas: no pin for ' + c); const li = cards[i].parentNode; li.setAttribute('id', slug(c)); li.setAttribute('class', i ? 'sa-item' : 'sa-item is-active'); });
  r.querySelector('.hub10-offices').insertAdjacentHTML('beforebegin', `<div class="sa-pick" role="group" aria-label="Select a service area">${cities.map((c, i) => `<button class="sa-btn" type="button" aria-pressed="${i === 0}" aria-controls="${slug(c)}">${esc(c)}</button>`).join('')}</div>`);
  const old = r.querySelectorAll('.hub10-pin');
  old[0].insertAdjacentHTML('beforebegin', cities.map((c, i) => `<img class="hub10-pin sa-pin${NEAR.has(c) ? ' sa-pin--s' : ''}${i ? '' : ' is-active'}" src="/v3/hub-pin${i ? '' : '-la'}.svg" alt="" title="${esc(c)}" width="28" height="36" style="left:${PINS[c][0]}px;top:${PINS[c][1]}px">`).join(''));
  old.forEach(p => p.remove());
  r.querySelectorAll('.hub10-label').filter(l => /Greater Los Angeles/.test(l.text)).forEach(l => l.remove());
  return r.toString();
};
export default {
  route: '/service-areas',
  title: 'Home Care Service Areas in California | 24 Hour Caregivers',
  desc: 'Find in-home care near you. Our caregivers serve families in 16 service areas across California, from Santa Rosa to San Diego. Request a free consultation.',
  body: () => [
    darkHero({ crumbs: [['Home', '/'], ['Service Areas']], h1: 'Serving Communities Across California', sub: 'Our caregivers work with families across California, from Santa Rosa to San Diego. Begin your Care Request to get matched to a caregiver in your area.', btn: 'Request Care' }),
    picker(areas({ id: 'find-your-area', eyebrow: 'Find your service area', h2: 'Find Home Care in Your Neighborhood', sub: 'Select your service area to learn more about home care near you.', noButton: true, light: true, view: city => `View ${city} Home Care →`,
      meta: city => AREAS[city] ? `<span class="np-area-addr">${esc(AREAS[city].addr)}</span><span class="np-area-served">Communities served: ${esc(AREAS[city].served)}</span>` : '',
      note: `Service Area addresses do not accept walk-in visits. Call <a href="${TEL}">(866) 681-7778</a> to speak with our care team.` })),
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
