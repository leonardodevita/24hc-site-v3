import { darkHero, faq, finalCta, esc } from '../../lib/compose.mjs';
const cats = [['Starting Care', '1', 7, []], ['Services & Scheduling', '2', 12, []], ['Daily Care & Safety', '3', 7, []], ['Caregivers', '4', 6, ['7.1']], ['Cost & Payment', '5', 9, []], ['Licensing & Locations', '6', 5, []]];
const slug = t => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z]+/g, '-');
export default {
  route: '/faq',
  title: 'California Home Care FAQs | 24 Hour Caregivers',
  desc: 'You have questions about our home care services. We have answers.',
  body: () => [
    darkHero({ crumbs: [['Home', '/'], ['Resources', '/resources'], ['FAQs']], eyebrow: 'Frequently asked questions', h1: 'California Home Care FAQs', sub: 'You have questions about our home care services. We have answers.' }),
    `<nav class="np-chips" aria-label="FAQ categories"><div class="frame np-chips-in">${cats.map((c, i) => `<a class="np-chip${i === 0 ? ' is-on' : ''}" href="#${slug(c[0])}">${esc(c[0])}</a>`).join('')}</div></nav>`,
    ...cats.map((c, i) => faq({ id: slug(c[0]), cls: 'np-faqgroup', eyebrow: `Category ${i + 1} of 6`, h2: c[0], sub: false, help: i === cats.length - 1, dark: i === 1 || i === 4,
      qs: [...Array.from({ length: c[2] }, (_, k) => `${c[1]}.${k + 1}`), ...c[3]].map(n => [`FAQ ${n} · [Question from the 24HC FAQ List]`]) })),
    finalCta(),
  ].join('\n'),
};
