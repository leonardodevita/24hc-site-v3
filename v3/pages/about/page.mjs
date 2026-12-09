import { sec, lightHero, faq, faqRefs, finalCta, testimonials, areas, cards, photo } from '../../lib/compose.mjs';
export default {
  route: '/about-us',
  title: 'About 24 Hour Caregivers | Family-Owned California Home Care Agency',
  desc: 'A family-owned California home care agency since 2008.',
  body: () => [
    lightHero({ crumb: 'About Us', eyebrow: 'About 24 Hour Caregivers', h1: 'A Family-Owned California Home Care Agency Since 2008', sub: '[1 to 2 sentences: who we are, who we serve, and where.]', btn2: ['Why Choose Us', '/why-us'], noRatings: true }),
    sec('home/14-founder.html', $ => { $.id('our-story').text('.s14-eyebrow', 'Our story').text('.s14-h2', 'Started by Allen Tahir in 2008').text('.s14-sub', '[2 to 3 short paragraphs: Allen founded the company in Los Angeles in 2008, why he started it, and how it grew to offices across California.]'); }),
    sec('careers/04-stats.html', $ => { $.id('numbers').texts('.car04-stat .serif', ['19 yrs', '5,000+', '16', '10,000+']).texts('.car04-l', ['In business [to verify]', 'Families served [to verify]', 'Service Areas', 'Caregiver network [to verify]']); }),
    cards({ id: 'values', dark: true, eyebrow: 'Our values', h2: 'The Values Behind Our Care', cards: [['heart', 'Compassionate Care'], ['users', 'Companionship'], ['shield', 'Peace of Mind'], ['award', 'Safety & Compliance'], ['book', 'Transparency & Communication'], ['clock', 'Flexibility']].map(([i, t]) => ({ i, t, d: '[1 sentence.]' })) }),
    sec('home/10-team.html', $ => { $.id('team').text('.s10-pill', 'Our team').text('.s10-h2', 'The People Behind 24 Hour Caregivers').text('.s10-lead', '[1 sentence.]').text('.s10-caption', '[Team cards: name, title, 1 sentence bio and photo for each team member. See the current About Us page.]').remove('.s10-ctas .btn', 1); }),
    photo('hero-walk.webp', 'A Caregiver and a client walking together outside', '50% 30%'),
    sec('whyus/09-licensed.html', $ => { $.text('.why00-eyebrow', 'Licensed and accredited').text('.why09-copy h2', 'Licensed, Bonded and Insured in California').text('.why00-lead', '[1 to 2 sentences.]').text('.why09-copy .btn', 'Request Care').text('.why09-cap', 'Department of Social Services · Home Care Services Bureau').count('.why09-checks > li', 3).texts('.why09-checks > li', ['State of California Home Care Organization License, HCO #194700206', 'BBB A+ Accredited', 'Inc. 5000 (2026)']); }),
    areas({ eyebrow: 'Service areas', h2: 'Caregivers in Communities Across California', sub: '[1 sentence.]' }),
    testimonials({ h2: 'Reviews From the Families We Serve', sub: '[1 sentence.]' }),
    faq({ dark: true, h2: 'Questions About 24 Hour Caregivers', qs: faqRefs(['1.7', '6.1', '6.5']) }),
    finalCta(),
  ].join('\n'),
};
