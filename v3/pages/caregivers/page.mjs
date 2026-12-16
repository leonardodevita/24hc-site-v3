import { sec, lightHero, faq, faqRefs, finalCta, testimonials, cards, head, btn, btnSecondary, photo, eyebrow, REVIEWS } from '../../lib/compose.mjs';
export default {
  route: '/our-caregivers',
  title: 'Our In-Home Caregivers | 24 Hour Caregivers',
  desc: 'Every Caregiver is a W-2 employee, background-checked, listed on California’s Home Care Aide Registry, and matched to your loved one’s needs and personality.',
  body: () => [
    lightHero({ crumb: 'Our Caregivers', eyebrow: 'Our Caregivers', h1: 'In-Home Caregivers Matched to Your Family', sub: 'Every Caregiver is a W-2 employee of 24 Hour Caregivers, background-checked and listed on California’s Home Care Aide Registry. Your family gets a dependable professional your loved one enjoys being around—we take care of the rest.', photo: '/v3/car-06-photo.webp' }),
    sec('careers/08-how-to-apply.html', $ => {
      $.id('how-we-hire').cls('dk').text('.why00-eyebrow', 'How we hire').text('.car08-head h2', 'Every Caregiver Meets the Same Standards').text('.why00-lead', 'A Caregiver completes every step below before meeting your loved one.').text('.car08-intro .btn', 'Request Care').hrefs('.car08-intro .btn', '/care-request').count('.car08-steps > li', 5)
        .texts('.car08-n', ['1', '2', '3', '4', '5']).texts('.car08-tx h3', ['Application and interview', 'Experience review', 'Live Scan background check', 'Home Care Aide Registry listing', 'Health screening'])
        .texts('.car08-tx p', ['Our hiring team reviews each application and interviews qualified candidates. Allen Tahir, our founder and CEO, personally approves every new Caregiver.', 'We prefer applicants with professional caregiving experience, and we also weigh each applicant’s qualifications, reliability, and compassion.', 'Every Caregiver is fingerprinted and cleared through a California Live Scan background check before hire.', 'Every Caregiver is listed on California’s Home Care Aide Registry, run by the Home Care Services Bureau.', 'Every Caregiver completes TB screening and must meet all health requirements before their first shift.']);
    }),
    // Reliable home care: four promises as an illustrated bento (rebuilt 2026-12-09, no shared partial)
    (() => {
      const av = (cls = '') => `<span class="np-rel-av ${cls}"><img src="/v3/11-photo-marlene.jpg" alt="" width="40" height="40" loading="lazy"></span>`;
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      return `<section class="np-sec np-alt np-rel" id="reliable"><div class="frame np-rel-in">
      <div class="np-rel-copy">${head({ eyebrow: 'Reliable home care', h2: 'A Familiar Face for Everyday Support', lead: 'We keep schedules consistent so your loved one sees the same Caregivers each week. If a Caregiver calls in sick, our Care Team arranges a backup Caregiver so there is no gap in care.' })}${btn('Request Care', '/care-request')}</div>
      <ul class="np-rel-grid">
        <li class="np-rel-tile np-rel-tile--wide"><div class="np-rel-art np-rel-week" aria-hidden="true">${days.map(d => `<span class="np-rel-day"><b>${d}</b>${av()}</span>`).join('')}</div><h3 class="serif">The same Caregivers on a set schedule</h3></li>
        <li class="np-rel-tile np-rel-tile--navy"><div class="np-rel-art np-rel-swap" aria-hidden="true">${av('is-out')}<i class="np-rel-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3l4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3"/></svg></i>${av('is-in')}</div><h3 class="serif">Backup coverage when a Caregiver is out</h3></li>
        <li class="np-rel-tile np-rel-tile--peach"><div class="np-rel-art np-rel-note" aria-hidden="true"><span class="np-rel-note-top">${av()}<i></i></span><i></i><i></i><i class="is-short"></i></div><h3 class="serif">A care journal in the home, plus our AxisCare portal</h3></li>
        <li class="np-rel-tile np-rel-tile--wide np-rel-tile--row"><div class="np-rel-art np-rel-chat" aria-hidden="true"><span class="np-rel-bub"><i></i><i class="is-short"></i></span><span class="np-rel-bub np-rel-bub--me">${av()}<i></i></span></div><h3 class="serif">Your Caregiver’s phone number for direct updates</h3></li>
      </ul></div></section>`;
    })(),
    photo('06-photo-companion.webp', 'A Caregiver organizing a client’s weekly medications in the kitchen', '50% 35%'),
    cards({ id: 'training', eyebrow: 'Training', h2: 'Training That Continues After Hiring', lead: 'We have partnered with CareAcademy for more than 10 years. Every Caregiver completes five hours of training before meeting a client and five more hours every year, as California’s Home Care Services Consumer Protection Act requires. Annual training keeps Caregivers current on safety and care practices for as long as they work with us. Examples of Caregiver training topics include:', cards: [['heart', 'Dementia care', 'Support for loved ones living with memory loss, confusion, and changes in routine.'], ['hand', 'Personal care and fall prevention', 'Safe help with bathing, dressing, walking, and transfers.'], ['shield', 'Safety and emergency procedures', 'Infection control, emergency procedures, and the limits of a Caregiver’s nonmedical role.']].map(([i, t, d]) => ({ i, t, d })) }),
    sec('whyus/08-matching.html', $ => {
      $.id('matching').cls('dk').text('.why00-eyebrow', 'Caregiver Compatibility Matching').text('.why08-head h2', 'Matched to Your Loved One’s Needs and Personality').text('.why00-lead', 'Caregiver Compatibility Matching considers more than availability and location. More than 9 out of 10 clients receive their perfect Caregiver match the first time. If the fit isn’t right, tell your Care Team, and we will find a new match right away.').remove('.why08-text').remove('.why08-intro').count('.why08-factor', 8).texts('.why08-ft', ['Condition-specific needs', 'Mobility needs', 'Personality', 'Language', 'Cultural fit', 'Gender preference', 'Interests and hobbies', 'Schedule']).html('.why08-ctas', btn('How Caregiver Compatibility Matching Works', '/why-us#matching'));
    }),
    testimonials({ h2: 'Our Clients Love Their Caregivers', sub: 'Read what families say about the Caregivers who support their loved ones.', items: REVIEWS['/our-caregivers'], href: '/testimonials' }),
    `<section class="np-band" id="join"><div class="frame np-band-in"><div class="np-band-card"><div class="np-band-tx">${eyebrow('W-2 Caregivers')}<h2 class="serif">Now Hiring Caregivers Across California</h2></div>${btn('View Careers', '/careers')}</div></div></section>`,
    faq({ h2: 'Questions About Our Caregivers', sub: 'Answers to common questions about how we screen, train, and match our Caregivers.', help: 'Call our Care Team at (866) 681-7778, Monday through Friday, 9am to 5pm.', qs: faqRefs(['1.4', '2.10', '3.6', '4.1', '4.2', '4.3', '4.5', '6.2', '6.3']) }),
    finalCta({ title: 'Call our Care Manager', agreement: 'a', sub: 'Our Care Team will help you find a Caregiver who fits your loved one’s needs and routine.' }),
  ].join('\n'),
};
