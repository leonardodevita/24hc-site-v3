import { sec, darkHero, faq, faqRefs, finalCta, areas, cards, card, head, ico, btn, btnPhone, link, esc, eyebrow, photo } from '../../lib/compose.mjs';
const ext = u => 'https://' + u;
export default {
  route: '/resources',
  title: 'Senior Care Resources for California Families | 24 Hour Caregivers',
  desc: 'Free programs, helplines and guides for families caring for an aging loved one at home.',
  body: () => [
    darkHero({ crumbs: [['Home', '/'], ['Resources']], eyebrow: 'Resources for families', h1: 'Senior Care Resources for California Families', sub: 'Free programs, helplines and guides for families caring for an aging loved one at home. The state of California or national nonprofits run most of these services.', btn: 'Request Care', micro: 'Free consultation. No obligation.' }),
    // 03 · Statewide support: two cards + featured hotline
    `<section class="np-sec" id="statewide"><div class="frame np-in">${head({ center: true, eyebrow: 'Statewide support', h2: 'California Programs for Older Adults and Family Caregivers', lead: 'California funds local programs for older adults, adults with disabilities, and the family members who care for them. One phone call connects you to the services in your county.' })}
<div class="np-frow"><ul class="np-grid np-grid--2">${[
      { i: 'hand', t: 'California Caregiver Resource Centers', d: 'Eleven nonprofit centers offer family caregivers counseling, training, respite and help with care planning.', link: ['aging.ca.gov/Caregiver_Resources', ext('aging.ca.gov/Caregiver_Resources')] },
      { i: 'shield', t: 'HICAP (Health Insurance Counseling and Advocacy Program)', d: 'Free, unbiased counseling on Medicare and long-term care insurance.', phone: ['(800) 434-0222', 'tel:+18004340222'], link: ['aging.ca.gov/hicap', ext('aging.ca.gov/hicap')] },
    ].map(card).join('')}</ul>
<div class="np-feature"><h3 class="serif">California Aging &amp; Adult Information Line</h3><p>Connects you to your local Area Agency on Aging for meals, transportation, respite care and family caregiver support.</p>${btnPhone('(800) 510-2020', 'tel:+18005102020')}${link('aging.ca.gov', ext('aging.ca.gov'))}</div></div></div></section>`,
    // 04 · Local help: map + directory by service area
    areas({ id: 'local-help', eyebrow: 'Local help', h2: 'Aging Services by Service Area', sub: 'Each county has its own Area Agency on Aging. Find the agency that serves your loved one’s home.', count: 'Area Agencies on Aging by Service Area', noButton: true,
      view: city => city === 'Los Angeles' ? 'Los Angeles Department of Aging · aging.lacity.org →' : '[Area Agency on Aging] →',
      first: { t: 'Eldercare Locator', d: 'Free national directory · (800) 677-1116 · eldercare.acl.gov →', href: ext('eldercare.acl.gov') } }),
    // 05 · Paying for care: image + list
    photo('hero-laugh.webp', 'A client and her Caregiver laughing together on the sofa', '50% 30%'),
    sec('careers/06-role.html', $ => {
      $.id('paying').text('.why00-eyebrow', 'Paying for care').text('h2', 'Medicare, Insurance and Other Benefits')
        .text('.why00-lead', 'Medicare may cover part-time home health care, when ordered by a doctor. It does not pay for nonmedical home care. Long-term care insurance and veterans benefits may help cover nonmedical home care. 24 Hour Caregivers works with most long-term care insurance providers. Call us to find out if you’re eligible for home care benefits with your policy.')
        .count('.car06-list > li', 3);
      const rows = [['Medicare', 'Check what Medicare covers at home, and get help with billing questions.', '<a class="np-link" href="tel:+18006334227">1-800-MEDICARE (1-800-633-4227)</a> · ' + link('medicare.gov', ext('medicare.gov'))],
        ['Social Security Administration', 'Apply for retirement, disability and Supplemental Security Income benefits.', link('ssa.gov', ext('ssa.gov'))],
        ['U.S. Department of Veterans Affairs', 'Veterans and surviving spouses may qualify for benefits that help pay for care at home.', link('va.gov', ext('va.gov'))]];
      $.all('.car06-list > li').forEach((li, i) => { li.querySelector('h3').set_content(esc(rows[i][0])); li.querySelector('p').set_content(esc(rows[i][1]) + `<span class="np-rowlinks">${rows[i][2]}</span>`); });
      $.after('.car06-list', `<div class="np-after">${btn('Explore Long-Term Care Insurance', '/long-term-care-insurance')}</div>`).cls('np-role');
    }),
    // 06 · Dementia support: two self-contained resources (dark)
    sec('_parts/two-paths.html', $ => {
      $.id('dementia').cls('dk np-two np-wide').text('.hub11-eyebrow', 'Dementia support').text('.hub11-head h2', 'Help for Families Living With Dementia').remove('.hub11-sub').remove('.hub11-note');
      $.text('.hub11-path h3', 'Alzheimer’s Association 24/7 Helpline').text('.hub11-text', 'Free, confidential support from dementia specialists in more than 200 languages.');
      const big = $.one('.hub11-top a.serif'); big.set_content('(800) 272-3900'); big.setAttribute('href', 'tel:+18002723900'); $.one('.hub11-top a.btn').setAttribute('href', 'tel:+18002723900');
      $.append('.hub11-top', link('alz.org/help-support/resources/helpline', ext('www.alz.org/help-support/resources/helpline')));
      $.text('.hub11-path h3', 'Family Caregiver Alliance', 1).text('.hub11-text', 'Fact sheets for family caregivers and a state-by-state directory of caregiver services.', 1);
      const b = $.all('.hub11-path')[1].querySelector('a.btn'); b.setAttribute('href', ext('www.caregiver.org')); b.setAttribute('target', '_blank'); b.setAttribute('rel', 'noopener'); b.querySelector('span').set_content('Visit caregiver.org');
      $.after('.hub11-paths', `<div class="np-after np-after--center">${btn('Explore Dementia & Alzheimer’s Care', '/services/dementia-and-alzheimers-care')}</div>`);
    }),
    // 07 · Rights and safety: authority card + list
    sec('hub/08-faq.html', $ => {
      $.id('rights').cls('np-static').text('.hub08-eyebrow', 'Rights and safety').text('.hub08-left h2', 'Checking a Caregiver and Reporting Concerns')
        .text('.hub08-sub', 'California licenses home care organizations and keeps a public registry of background-checked Home Care Aides. Every 24 Hour Caregivers Caregiver is background-checked and listed on California’s Home Care Aide Registry.')
        .text('.hub08-help-h', 'Home Care Services Bureau').text('.hub08-help-p', 'Licenses home care organizations in California and takes complaints.').text('.hub08-help .btn', '(877) 424-5778').hrefs('.hub08-help .btn', 'tel:+18774245778').count('.hub08-item', 3);
      $.one('.hub08-acc').removeAttribute('data-s15-accordion');
      const rows = [['California Home Care Aide Registry', 'Search by name and ID number to confirm that a Home Care Aide is registered with the state.', link('ccld.dss.ca.gov/hcsregistry', ext('www.ccld.dss.ca.gov/hcsregistry'))],
        ['Health Care Rights', '[Verify: 1 sentence describing healthcarerights.org, or remove this card.]', link('healthcarerights.org', ext('healthcarerights.org'))],
        ['[Adult Protective Services · Service Area]', 'Placeholder: county Adult Protective Services hotline for each Service Area.', '']];
      $.all('.hub08-item').forEach((it, i) => { it.setAttribute('class', it.getAttribute('class').replace(/\s*is-open/, '') + ' is-open'); it.querySelector('.hub08-q').set_content(`<span class="hub08-qt">${esc(rows[i][0])}</span>`); const p = it.querySelector('.hub08-panel'); p.removeAttribute('id'); p.removeAttribute('aria-labelledby'); it.querySelector('.hub08-a').set_content(`<p>${esc(rows[i][1])}</p>${rows[i][2] ? `<p>${rows[i][2]}</p>` : ''}`); });
    }),
    // 08 · Blog (dark)
    sec('hub/09-blog.html', $ => {
      $.cls('dk').text('.hub09-eyebrow', 'From our blog').text('.hub09-head h2', 'Explore Our Guides for Families New to Home Care').remove('.hub09-sub').text('.hub09-top > .btn', 'Explore Our Blog');
      const b = $.one('.hub09-top > .btn'); b.setAttribute('class', 'btn btn--inverse'); b.querySelectorAll('img')[0].setAttribute('src', '/v3/btn-arrow-right-a.svg'); b.querySelectorAll('img')[1].setAttribute('src', '/v3/btn-arrow-right-inv-hover.svg');
      const a = [['Paying for care', 'Medicare vs. Medicaid vs. Long-Term Care Insurance for Home Care', 'Which of the three programs can help pay for nonmedical home care, and where each one stops.', 'Dec 4, 2026'], ['Dementia & Alzheimer’s care', 'Sundowning in Dementia: Symptoms, Causes, and How to Help', 'Why confusion and restlessness can get worse later in the day, and ways to ease evenings at home.', 'Nov 17, 2026'], ['Planning for care', 'When Is It Time to Get a Caregiver for an Elderly Parent?', 'Seven signs a parent may need help at home, and how to choose the right level of care.', 'Nov 27, 2026']];
      $.all('.hub09-card').forEach((c, i) => { c.querySelector('.hub09-card-tag').set_content(esc(a[i][0])); c.querySelector('h3').set_content(esc(a[i][1])); c.querySelector('.hub09-card-text').set_content(esc(a[i][2])); c.querySelector('time').set_content(a[i][3]); });
    }),
    faq({ h2: 'Common Questions From Families', qs: faqRefs(['5.5', '6.3']) }),
    finalCta({ h2: 'Still Have Questions? Our Care Team Can Help.', sub: 'Our experienced Care Team will help you sort through your options and plan the next step.' }),
  ].join('\n'),
};
