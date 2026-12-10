// City page template · Alhambra (Figma 1129:3735), child of the Pasadena location. Same sections as the location template
// in the order of the frame; copy with [brackets] is placeholder until the current /alhambra copy is migrated.
import { sec, esc } from '../../lib/compose.mjs';

const CITY = 'Alhambra', PARENT = 'Pasadena';
const swap = html => html.replaceAll(PARENT, CITY);

export default {
  route: '/alhambra',
  title: 'Senior Caregivers & Home Care in Alhambra, CA | 24 Hour Caregivers',
  desc: 'In-home caregivers for seniors and adults with disabilities in Alhambra and the San Gabriel Valley, served from our Pasadena office.',
  body: () => [
    sec('pasadena/02-hero.html', $ => {
      $.html('.loc02-crumbs', `<a href="/">Home</a><img src="/v3/loc-chev.svg" alt="" width="14" height="14"><a href="/service-areas">Service Areas</a><img src="/v3/loc-chev.svg" alt="" width="14" height="14"><a href="/locations/pasadena">${PARENT}</a><img src="/v3/loc-chev.svg" alt="" width="14" height="14"><span aria-current="page">${CITY}</span>`);
      $.text('.loc02-pill span', `${CITY}, CA · San Gabriel Valley`).text('h1', `We’re 24 Hour Caregivers, the leading senior care providers in ${CITY}`);
      $.text('.loc02-sub', `[1 to 2 sentences from the current page: senior care in ${CITY} and across the San Gabriel Valley.]`);
      $.text('.loc02-fact-k', `Served from our ${PARENT} office`).cls('loc02--city');
    }),
    sec('pasadena/03-credibility.html'),
    sec('pasadena/04-aging.html', $ => {
      $.text('.loc04-h2', `Senior Caregivers & Homecare in ${CITY}, CA`);
      $.html('.loc04-body', esc(`[Intro from the current page: our ${CITY} team and the local community (${CITY} Park and nearby). Then “Our Commitment to Home Care”: family-run, helping clients live safely and comfortably at home.]`));
    }),
    swap(sec('pasadena/07-services.html')),
    sec('pasadena/06-why.html', $ => $.text('.loc06-sub', `${CITY} families trust us with the people they love most. Here’s what makes the difference.`)),
    sec('pasadena/14-cities.html', $ => {
      $.id('neighborhoods').text('.loc14-over', `${CITY} and nearby areas`).text('.loc14-h2', 'Neighborhoods We Serve');
      $.text('.loc14-lead', `[1 to 2 sentences: our Caregivers are dispatched throughout ${CITY}, with coverage of nearby areas.]`);
      const pill = $.one('.loc14-count'); pill.replaceWith(`<a class="loc14-count loc14-count--link" href="/locations/pasadena"><i aria-hidden="true"></i>Part of our ${PARENT} service area</a>`);
      const here = $.all('.loc14-city').find(a => a.text.trim() === CITY); here.replaceWith(`<span class="loc14-city loc14-city--here" aria-current="page">${CITY} · you are here</span>`);
    }),
    sec('pasadena/10-reviews.html', $ => $.text('.loc10-h2', `Kind Words for 24 Hour Caregivers ${CITY}`)),
    sec('pasadena/11-office.html', $ => $.text('.loc11-eyebrow span', `Served from our ${PARENT} office`)),
    sec('pasadena/08-steps.html', $ => $.text('.loc08-sub', `Most ${CITY} families have a caregiver in place within days, and same-day care is often possible for urgent needs.`)),
    sec('pasadena/15-cta.html', $ => {
      $.text('.loc15-h2', `Begin care in ${CITY} today.`);
      $.text('.loc15-sub', `Our ${CITY} Care Coordinators are a call or a click away. Tell us about your situation and we’ll respond within 24 hours, same day for urgent needs.`);
    }),
  ].join('\n'),
};
