import { sec, darkHero, faq, faqRefs, finalCta, testimonials, areas, btnPhone, photo } from '../../lib/compose.mjs';
export default {
  route: '/service-areas',
  title: 'Home Care Services Across California | 24 Hour Caregivers',
  desc: 'Caregivers serving families in 16 Service Areas across California.',
  body: () => [
    darkHero({ crumbs: [['Home', '/'], ['Service Areas']], eyebrow: 'Service areas', h1: 'Home Care Services Across California', sub: '[1 to 2 sentences: Caregivers serving families in 16 Service Areas across California.]', btn: 'Request Care' }),
    areas({ id: 'find-your-area', eyebrow: 'Find your service area', h2: 'Our California Service Areas', sub: '[1 sentence.]', noButton: true, light: true, view: city => `View ${city} Home Care →` }),
    photo('12-photo-together.webp', 'A Caregiver and a client sitting together by the pool of a California home', '50% 55%'),
    sec('careers/07-requirements.html', $ => {
      $.id('local-care').cls('np-alt').text('.why00-eyebrow', 'Local care').text('.car07-copy h2', 'Local Caregivers Who Know Your Community').text('.why00-lead', '[2 to 3 sentences: Caregivers who live and work in the area, and faster starts.]').text('.car07-copy .btn', 'Request Care').hrefs('.car07-copy .btn', '/care-request')
        .text('.car07-card h3', 'Don’t see your city?').remove('.car07-list').append('.car07-card', `<p class="np-cardp">[1 to 2 sentences: our Caregivers may still serve your area. Call to check.]</p>${btnPhone()}`);
    }),
    sec('home/06-services.html', $ => { $.text('.s06-eyebrow', 'Our services').text('.s06-title', 'Services Available in Every Area').remove('.s06-sub'); }),
    testimonials({ h2: 'Kind Words for 24 Hour Caregivers', sub: '[1 sentence.]' }),
    faq({ dark: true, h2: 'Questions About Our Service Areas', qs: faqRefs(['6.4']) }),
    finalCta(),
  ].join('\n'),
};
