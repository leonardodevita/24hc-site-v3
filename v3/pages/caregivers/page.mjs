import { sec, lightHero, faq, faqRefs, finalCta, testimonials, cards, head, btn, btnSecondary, photo } from '../../lib/compose.mjs';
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
    // Reliable home care: four promises as an illustrated bento (rebuilt 2026-12-09, no shared partial)
    (() => {
      const av = (cls = '') => `<span class="np-rel-av ${cls}"><img src="/v3/11-photo-marlene.jpg" alt="" width="40" height="40" loading="lazy"></span>`;
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      return `<section class="np-sec np-alt np-rel" id="reliable"><div class="frame np-rel-in">
      <div class="np-rel-copy">${head({ eyebrow: 'Reliable home care', h2: 'A Familiar Face For Everyday Support', lead: '[2 to 3 sentences: we keep schedules consistent so your loved one sees the same Caregivers, and if a Caregiver calls in sick, our Care Team arranges a backup so there is no gap in care.]' })}${btn('Request Care', '/care-request')}</div>
      <ul class="np-rel-grid">
        <li class="np-rel-tile np-rel-tile--wide"><div class="np-rel-art np-rel-week" aria-hidden="true">${days.map(d => `<span class="np-rel-day"><b>${d}</b>${av()}</span>`).join('')}</div><h3 class="serif">The same Caregivers on a set schedule</h3></li>
        <li class="np-rel-tile np-rel-tile--navy"><div class="np-rel-art np-rel-swap" aria-hidden="true">${av('is-out')}<i class="np-rel-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3l4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3"/></svg></i>${av('is-in')}</div><h3 class="serif">Backup coverage when a Caregiver is out</h3></li>
        <li class="np-rel-tile np-rel-tile--peach"><div class="np-rel-art np-rel-note" aria-hidden="true"><span class="np-rel-note-top">${av()}<i></i></span><i></i><i></i><i class="is-short"></i></div><h3 class="serif">Daily care notes your family can read</h3></li>
        <li class="np-rel-tile np-rel-tile--wide np-rel-tile--row"><div class="np-rel-art np-rel-chat" aria-hidden="true"><span class="np-rel-bub"><i></i><i class="is-short"></i></span><span class="np-rel-bub np-rel-bub--me">${av()}<i></i></span></div><h3 class="serif">Direct contact with your Caregiver</h3></li>
      </ul></div></section>`;
    })(),
    photo('06-photo-companion.webp', 'A Caregiver organizing a client’s weekly medications in the kitchen', '50% 35%'),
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
