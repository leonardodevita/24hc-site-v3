import { sec, darkHero, faq, faqRefs, finalCta, testimonials, cards, btn, photo } from '../../lib/compose.mjs';
export default {
  route: '/long-term-care-insurance',
  title: 'Using Long-Term Care Insurance for Home Care | 24 Hour Caregivers',
  desc: 'Your policy may help cover the cost of in-home care, and our team helps you use it.',
  body: () => [
    darkHero({ crumbs: [['Home', '/'], ['Resources', '/resources'], ['Long-Term Care Insurance']], eyebrow: 'Long-term care insurance', h1: 'Using Long-Term Care Insurance for Home Care', sub: '[1 to 2 sentences: your policy may help cover the cost of in-home care, and our team helps you use it.]', btn: 'Request Care', micro: 'Coverage and reimbursement depend on your policy.' }),
    cards({ id: 'how-it-works', cls: 'np-sec--tight', eyebrow: 'How it works', h2: 'Home Care Coverage in Long-Term Care Policies', lead: '[2 to 3 sentences: plain explanation of how policies typically cover in-home care, and that each policy differs.]' }),
    cards({ id: 'how-we-help', dark: true, cols: 2, eyebrow: 'How we help', h2: 'Help With Your Claim, From Start to Finish', cards: [
      { i: 'shield', t: 'Understand your coverage and eligibility', d: '[1 sentence.]' }, { i: 'calendar', t: 'Plan care around your policy benefits', d: '[1 sentence.]' },
      { i: 'hand', t: 'Guide you through the claims process', d: '[1 sentence.]' }, { i: 'dollar', t: 'Prepare Caregiver hours and invoices for reimbursement', d: '[1 sentence.]' }] }),
    photo('12-photo-reading.webp', 'A Caregiver reviewing paperwork at an outdoor table', '50% 35%'),
    sec('hub/06-insurance.html', $ => {
      $.id('before-you-call').cls('np-alt').text('.hub06-eyebrow', 'Before you call').text('.hub06-head h2', 'Tell Us About Your Insurance').remove('.hub06-lede').text('.hub06-label', 'Have ready').count('.hub06-list > li', 1)
        .text('.hub06-list li span:last-child', '[Placeholder: documents or information to have ready, to confirm with Allen]').text('.hub06-copy > .btn', 'Request Care').hrefs('.hub06-copy > .btn', '/care-request');
    }),
    testimonials({ h2: 'Trusted By Families Across California' }),
    faq({ dark: true, h2: 'Long-Term Care Insurance FAQs', qs: faqRefs(['1.6', '5.5', '5.6', '5.8', '5.9']) }),
    finalCta(),
  ].join('\n'),
};
