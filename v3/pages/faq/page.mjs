import { parse } from 'node-html-parser';
import { darkHero, faq, finalCta, btn, esc } from '../../lib/compose.mjs';
import { FAQS } from '../../lib/faqs-1217.mjs';
// Categories and ranges from the copy doc (12/17/2026): FAQ 1.1 to 1.9, 2.1 to 2.14, 3.1 to 3.7, 4.1 to 4.8, 5.1 to 5.12, 6.1 to 6.5, 7.1 to 7.10.
const cats = [['Starting Care', '1', 9], ['Services & Scheduling', '2', 14], ['Daily Care & Safety', '3', 7], ['Caregivers', '4', 8], ['Cost & Payment', '5', 12], ['Licensing & Locations', '6', 5], ['Service-Specific Questions', '7', 10]];
const qs = c => Array.from({ length: c[2] }, (_, k) => { const f = FAQS[`${c[1]}.${k + 1}`]; if (!f) throw new Error(`faq page: FAQ ${c[1]}.${k + 1} is not in the FAQ list`); return f; });
// Implementation note of the FAQ list: a care request CTA after each major section.
// Request Care button inside the accordion card, bottom right (Figma "CTA row · Request Care")
const withCta = html => { const root = parse(html); root.querySelector('.hub08-acc').insertAdjacentHTML('beforeend', `<div class="np-faqcta">${btn('Request Care')}</div>`); return root.toString(); };
const slug = t => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z]+/g, '-');
export default {
  route: '/faq',
  title: 'Home Care FAQs | 24 Hour Caregivers',
  desc: 'Answers to common questions about in-home care in California: costs, scheduling, caregiver screening, long-term care insurance, and how to get started.',
  body: () => [
    darkHero({ crumbs: [['Home', '/'], ['Resources', '/resources'], ['FAQs']], eyebrow: 'Frequently asked questions', h1: 'California Home Care FAQs', sub: 'You have questions about our home care services. We have answers.' }),
    `<nav class="np-chips" aria-label="FAQ categories"><div class="frame np-chips-in">${cats.map((c, i) => `<a class="np-chip${i === 0 ? ' is-on' : ''}" href="#${slug(c[0])}">${esc(c[0])}</a>`).join('')}</div></nav>`,
    ...cats.map((c, i) => withCta(faq({ id: slug(c[0]), cls: 'np-faqgroup', eyebrow: `Category ${i + 1} of ${cats.length}`, h2: c[0], sub: false, help: i === cats.length - 1 ? 'Call to speak with our Care Manager, Monday through Friday, 9am to 5pm.' : false, dark: [1, 4, 6].includes(i), qs: qs(c) }))),
    finalCta({ agreement: 'a', sub: 'Our care team can help you understand your options and plan the next step for your family.' }),
  ].join('\n'),
};
