import { sec, darkHero, faq, faqRefs, finalCta, testimonials, cards, btn, photo, REVIEWS, TEL } from '../../lib/compose.mjs';
import { ltcHero, ltcHow, ltcHelp } from '../../lib/d16.mjs';
export default {
  route: '/long-term-care-insurance',
  title: 'Long-Term Care Insurance for Home Care | 24 Hour Caregivers',
  desc: 'Many long-term care insurance policies help pay for home care. Our care team reviews your benefits with you and prepares the paperwork your insurer requires.',
  body: () => [
    ltcHero({ crumbs: [['Home', '/'], ['Resources', '/resources'], ['Long-Term Care Insurance']], h1: 'Using Long-Term Care Insurance for Home Care', sub: 'Many long-term care insurance policies help pay for nonmedical care at home. Our care team reviews your benefits with you and prepares the paperwork your insurer requires.', micro: 'Coverage and reimbursement depend on your policy.' }),
    ltcHow({ eyebrow: 'How it works', h2: 'Home Care Coverage in Long-Term Care Policies', lead: 'Most traditional long-term care policies pay benefits when a person needs substantial help with at least two of six Activities of Daily Living: bathing, dressing, eating, toileting, transferring, and continence. People with severe cognitive impairment, including Alzheimer’s disease or dementia, may also qualify if they need supervision to stay safe.' }),
    ltcHelp({ eyebrow: 'How we help', h2: 'Help With Your Claim, From Start to Finish', steps: [['coverage', 'Understand your coverage and eligibility', 'We review your policy’s benefits, eligibility requirements, and elimination period with you, and answer any questions you may have.'], ['care-plan', 'Plan care around your policy benefits', 'Our care team builds a care schedule around your loved one’s needs based on your budget and the benefits your policy provides.'], ['claims', 'Guide you through the claims process', 'Get help with understanding the long-term care claims process. We can provide assistance with forms and documentation of eligibility.'], ['invoices', 'Prepare caregiver hours and invoices for reimbursement', 'We can prepare itemized invoices, timesheets, and care notes to submit to your insurer to help you receive your insurance claim benefits.']],
      body: ['Depending on your insurer and policy, you can pay us directly and receive reimbursement, or we can arrange direct payment through an Assignment of Benefits when your insurer allows it.', 'Your insurance company decides eligibility and approves benefits. We can’t approve claims or guarantee reimbursement, but we can help you complete the required documentation and understand your options.'] }),
    sec('hub/06-insurance.html', $ => {
      $.id('before-you-call').cls('np-alt d16-bc').before('.hub06-card', '<img class="d16-bc-photo" src="/v3/d16-ltc-folder.webp" alt="A policy folder open on a table, with glasses and a cup of coffee" width="501" height="668" loading="lazy" decoding="async">').text('.hub06-eyebrow', 'Call to get started').text('.hub06-head h2', 'Tell Us About Your Insurance').text('.hub06-lede', 'Before you call, gather all the information about your policy:').remove('.hub06-label').count('.hub06-list > li', 6)
        .texts('.hub06-list li span:last-child', ['Name of your insurance company', 'Policy number, and a copy of the policy if you have it', 'Daily or monthly benefit amount', 'Elimination period', 'Your loved one’s current condition and care needs', 'Claim status, if you’ve already started a claim'])
        .after('.hub06-list', '<p class="np-body1">Don’t have all of this yet? You can still give us a call. We’ll do what we can to help.</p>')
        .text('.hub06-copy > .btn', 'Request Care').hrefs('.hub06-copy > .btn', '/care-request').text('.hub06-fine', 'Coverage and reimbursement depend on your policy.');
      const b = $.one('.hub06-copy > .btn'); b.replaceWith(`<div class="d16-bc-call">${b.toString()}<p class="d16-orcall">or call <a href="${TEL}"><img src="/v3/btn-phone.svg" alt="" width="16" height="16">(866) 681-7778</a></p></div>`);
    }),
    testimonials({ h2: 'Trusted by Families Across California', sub: 'See why families across California trust our care team with their loved one’s care.', items: REVIEWS['/long-term-care-insurance'], href: '/testimonials' }),
    faq({ dark: true, h2: 'Long-Term Care Insurance FAQs', qs: faqRefs(['1.6', '5.5', '5.6', '5.8', '5.9', '5.11']) }),
    finalCta({ title: 'Call our Care Manager', agreement: 'a', sub: 'Our care team can review your policy with you and help you plan the next step, at no cost.' }),
  ].join('\n'),
};
