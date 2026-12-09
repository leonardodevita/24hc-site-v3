import { sec, lightHero, faq, faqRefs, finalCta, testimonials, cards, btn, btnSecondary } from '../../lib/compose.mjs';
export default {
  route: '/our-caregivers',
  title: 'Our Caregivers | 24 Hour Caregivers',
  desc: 'In-home Caregivers matched to your family.',
  body: () => [
    lightHero({ crumb: 'Our Caregivers', eyebrow: 'Our Caregivers', h1: 'In-Home Caregivers Matched to Your Family', sub: '[1 to 2 sentences: who our Caregivers are and how families benefit from how we hire, train, and match them.]', btn2: ['Join Our Team', '/careers'], photo: '/v3/car-06-photo.webp' }),
    sec('careers/08-how-to-apply.html', $ => {
      $.id('how-we-hire').cls('dk').text('.why00-eyebrow', 'How we hire').text('.car08-head h2', 'Every Caregiver Meets the Same Standards').text('.why00-lead', '[1 sentence: every Caregiver completes the same screening before meeting a client.]').text('.car08-intro .btn', 'Request Care').hrefs('.car08-intro .btn', '/care-request').count('.car08-steps > li', 5)
        .texts('.car08-n', ['1', '2', '3', '4', '5']).texts('.car08-tx h3', ['Application and interview', 'Experience and references', 'Live Scan background check', 'HCSB registration', 'Health screening'])
        .texts('.car08-tx p', ['[1 sentence.]', '[1 sentence. Minimum of one year of experience.]', '[1 sentence.]', '[1 sentence: registered with the California Home Care Services Bureau.]', '[1 sentence: TB test or chest X-ray, and a physical exam within the past year.]']);
    }),
    sec('careers/07-requirements.html', $ => {
      $.id('reliable').text('.why00-eyebrow', 'Reliable home care').text('.car07-copy h2', 'A Familiar Face For Everyday Support').text('.why00-lead', '[2 to 3 sentences: we keep schedules consistent so your loved one sees the same Caregivers, and if a Caregiver calls in sick, our Care Team arranges a backup so there is no gap in care.]').text('.car07-copy .btn', 'Request Care').hrefs('.car07-copy .btn', '/care-request')
        .remove('.car07-card h3').count('.car07-list > li', 4).texts('.car07-list > li', ['The same Caregivers on a set schedule', 'Backup coverage when a Caregiver is out', 'Daily care notes your family can read', 'Direct contact with your Caregiver']);
    }),
    cards({ id: 'training', eyebrow: 'Training', h2: 'Training That Continues After Hiring', lead: '[2 sentences: training through our CareAcademy partnership, and how it continues after hiring.]', cards: [1, 2, 3].map(n => ({ i: 'book', t: `[Training topic ${n}]`, d: 'Placeholder: training topic, to confirm with Allen.', ph: true })) }),
    sec('whyus/08-matching.html', $ => {
      $.id('matching').cls('dk').text('.why00-eyebrow', 'Caregiver Compatibility Matching').text('.why08-head h2', 'Matched to Your Loved One’s Needs and Personality').text('.why00-lead', '[2 sentences: what we consider when we match, and what happens if the fit isn’t right.]').remove('.why08-text').html('.why08-ctas', btn('How We Match Clients With Caregivers', '/why-us#matching'));
    }),
    testimonials({ h2: 'Our Clients Love Their Caregivers', sub: '[1 sentence.]' }),
    `<section class="np-band" id="join"><div class="frame np-band-in"><div class="np-band-card"><h2 class="serif">Now Hiring Caregivers Across California</h2>${btn('View Careers', '/careers')}</div></div></section>`,
    faq({ h2: 'Questions About Our Caregivers', qs: faqRefs(['1.4', '2.10', '3.6', '4.1', '4.2', '4.3', '4.5', '6.2', '6.3']) }),
    finalCta(),
  ].join('\n'),
};
