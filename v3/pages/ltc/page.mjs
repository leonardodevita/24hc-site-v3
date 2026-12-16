import { sec, darkHero, faq, faqRefs, finalCta, testimonials, cards, btn, photo, REVIEWS, TEL } from '../../lib/compose.mjs';
export default {
  route: '/long-term-care-insurance',
  title: 'Long-Term Care Insurance for Home Care | 24 Hour Caregivers',
  desc: 'Many long-term care insurance policies help pay for home care. Our Care Team reviews your benefits with you and prepares the paperwork your insurer requires.',
  body: () => [
    darkHero({ crumbs: [['Home', '/'], ['Resources', '/resources'], ['Long-Term Care Insurance']], eyebrow: 'Long-term care insurance', h1: 'Using Long-Term Care Insurance for Home Care', sub: 'Many long-term care insurance policies help pay for nonmedical care at home. Our Care Team reviews your benefits with you and prepares the paperwork your insurer requires.', btn: 'Request Care', micro: 'Coverage and reimbursement depend on your policy.' }),
    cards({ id: 'how-it-works', cls: 'np-sec--tight', eyebrow: 'How it works', h2: 'Home Care Coverage in Long-Term Care Policies', lead: 'Most traditional long-term care policies pay benefits when a person needs substantial help with at least two of six Activities of Daily Living: bathing, dressing, eating, toileting, transferring, and continence. People with severe cognitive impairment, including Alzheimer’s disease or dementia, may also qualify if they need supervision to stay safe.' }),
    cards({ id: 'how-we-help', dark: true, cols: 2, eyebrow: 'How we help', h2: 'Help With Your Claim, From Start to Finish', cards: [
      { i: 'shield', t: 'Understand your coverage and eligibility', d: 'We review your policy’s benefits, eligibility requirements, and elimination period with you, and answer any questions you may have.' }, { i: 'calendar', t: 'Plan care around your policy benefits', d: 'Our Care Team builds a care schedule around your loved one’s needs based on your budget and the benefits your policy provides.' },
      { i: 'hand', t: 'Guide you through the claims process', d: 'Get help with understanding the long-term care claims process. We can provide assistance with forms and documentation of eligibility.' }, { i: 'dollar', t: 'Prepare Caregiver hours and invoices for reimbursement', d: 'We can prepare itemized invoices, timesheets, and care notes to submit to your insurer to help you receive your insurance claim benefits.' }],
      after: '<div class="np-body2"><p>Depending on your insurer and policy, you can pay us directly and receive reimbursement, or we can arrange direct payment through an Assignment of Benefits when your insurer allows it.</p><p>Your insurance company decides eligibility and approves benefits. We can’t approve claims or guarantee reimbursement, but we can help you complete the required documentation and understand your options.</p></div>' }),
    photo('12-photo-reading.webp', 'A Caregiver reviewing paperwork at an outdoor table', '50% 35%'),
    sec('hub/06-insurance.html', $ => {
      $.id('before-you-call').cls('np-alt').text('.hub06-eyebrow', 'Call to get started').text('.hub06-head h2', 'Tell Us About Your Insurance').text('.hub06-lede', 'Before you call, gather all the information about your policy:').remove('.hub06-label').remove('.hub06-note').count('.hub06-list > li', 6)
        .texts('.hub06-list li span:last-child', ['Name of your insurance company', 'Policy number, and a copy of the policy if you have it', 'Daily or monthly benefit amount', 'Elimination period', 'Your loved one’s current condition and care needs', 'Claim status, if you’ve already started a claim'])
        .after('.hub06-list', '<p class="np-body1">Don’t have all of this yet? You can still give us a call. We’ll do what we can to help.</p>')
        .text('.hub06-copy > .btn', 'Request Care').hrefs('.hub06-copy > .btn', '/care-request').html('.hub06-fine', `or call <a href="${TEL}">(866) 681-7778</a>`);
    }),
    testimonials({ h2: 'Trusted by Families Across California', sub: 'See why families across California trust our Care Team with their loved one’s care.', items: REVIEWS['/long-term-care-insurance'], href: '/testimonials' }),
    faq({ dark: true, h2: 'Long-Term Care Insurance FAQs', qs: faqRefs(['1.6', '5.5', '5.6', '5.8', '5.9']) }),
    finalCta({ title: 'Call our Care Manager', agreement: 'a', sub: 'Our Care Team can review your policy with you and help you plan the next step, at no cost.' }),
  ].join('\n'),
};
