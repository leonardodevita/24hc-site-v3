// Links inside the FAQ answers and structured data. Both run on the built HTML of every page (build-home.mjs).
import { parse } from 'node-html-parser';
const HOST = 'https://www.24hourcaregivers.com', PHONE = '+1-866-681-7778';

// First mention of a service or topic in an answer links to its page. Two links per answer, two per target on a page, never to the page itself.
const RULES = [
  [/\bCare Request [Ff]orm\b/, '/care-request'],
  [/\b(?:Alzheimer’s disease or dementia|dementia|Alzheimer’s)\b/, '/services/dementia-and-alzheimers-care'],
  [/\b24-hour (?:home )?care\b/i, '/services/24-hour-home-care'],
  [/\blive-in care\b/i, '/services/24-hour-home-care'],
  [/\brespite care\b/i, '/services/respite-care'],
  [/\bhospice care\b/i, '/services/hospice-care'],
  [/\bcompanion care\b/i, '/services/home-care-and-companionship'],
  [/\blong-term care insurance(?: policies)?\b/i, '/long-term-care-insurance'],
  [/\bCaregiver Compatibility Matching\b/, '/why-us#matching'],
  [/\bservice areas\b/, '/service-areas'],
  [/\bVeterans Home Care Program\b/, '/veterans-home-care-program'],
];
const isFaq = q => /\?\s*$/.test(q);
const pairs = root => root.querySelectorAll('main [role="region"][aria-labelledby]').map(p => {
  const b = root.getElementById(p.getAttribute('aria-labelledby'));
  return b && [b.text.replace(/\s+/g, ' ').trim(), p];
}).filter(x => x && isFaq(x[0]));

export function inTextLinks(html, route) {
  if (!html.includes('role="region"')) return html;
  const root = parse(html, { comment: true }), used = {};
  for (const [, panel] of pairs(root)) {
    let n = panel.querySelectorAll('a').length;
    const here = new Set(panel.querySelectorAll('a').map(a => a.getAttribute('href')));
    for (const [re, href] of RULES) {
      const page = href.split('#')[0];
      if (n >= 2) break;
      if (page === route || here.has(href) || (used[href] || 0) >= 2) continue;
      const p = panel.querySelectorAll('p, li').find(e => e.childNodes.some(c => c.nodeType === 3 && re.test(c.rawText)));
      if (!p) continue;
      const t = p.childNodes.find(c => c.nodeType === 3 && re.test(c.rawText));
      t.rawText = t.rawText.replace(re, m => `<a class="np-link faq-in" href="${href}">${m}</a>`);
      here.add(href); used[href] = (used[href] || 0) + 1; n++;
    }
  }
  return root.toString();
}

const tag = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>\n`;
const ORG = {
  '@type': 'HomeHealthCareService', '@id': HOST + '/#organization', name: '24 Hour Caregivers', url: HOST + '/', telephone: PHONE, foundingDate: '2008',
  founder: { '@type': 'Person', name: 'Allen Tahir' },
  address: { '@type': 'PostalAddress', streetAddress: '2659 Townsgate Rd. Ste. 132', addressLocality: 'Westlake Village', addressRegion: 'CA', postalCode: '91361', addressCountry: 'US' },
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
  areaServed: { '@type': 'State', name: 'California' },
};
export function schema(html, p) {
  const root = parse(html), out = [];
  const faqs = pairs(root).map(([q, panel]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: panel.text.replace(/\s+/g, ' ').trim() } }));
  if (['/', '/about-us', '/contact-us'].includes(p.route)) out.push({ '@context': 'https://schema.org', ...ORG });
  if (p.local) out.push({ '@context': 'https://schema.org', ...ORG, '@id': HOST + p.route + '#local', name: p.local.name, url: HOST + p.route, parentOrganization: { '@id': ORG['@id'] },
    address: { ...ORG.address, streetAddress: p.local.street, addressLocality: p.local.city, postalCode: p.local.zip }, areaServed: p.local.areas.map(a => ({ '@type': 'City', name: a })) });
  if (/^\/services\/.|^\/veterans/.test(p.route)) out.push({ '@context': 'https://schema.org', '@type': 'Service', name: root.querySelector('h1').text.replace(/\s+/g, ' ').trim(), description: p.desc, url: HOST + p.route, provider: { '@id': ORG['@id'], '@type': ORG['@type'], name: ORG.name }, areaServed: ORG.areaServed });
  if (faqs.length) out.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs });
  return out.map(tag).join('');
}
