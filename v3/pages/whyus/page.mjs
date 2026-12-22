import { sec, faq } from '../../lib/compose.mjs';
import { FAQS } from '../../lib/faqs-1217.mjs';

// FAQ set of the copy doc (12/17/2026) for Why Choose Us. Questions and answers: 24HC FAQ List (core), 12/17/2026.
const FAQ = ['1.4', '1.8', '2.10', '3.6', '3.7', '4.1', '4.2', '4.3', '4.4', '4.7', '6.1', '6.2'];
const PARTS = ['03-hero', '04-decision', '05-apart', '05z-photo', '06-proof', '07-w2', '08-matching', '09-licensed', '10-caregivers', '11-reviews'];

export default {
  route: '/why-us',
  title: 'Why Us | 24 Hour Caregivers',
  desc: '24 Hour Caregivers has built our reputation by upholding exceptional standards in home care service. We deeply value our clients and our community—that’s why we take the time to get to know you, and find the best solution for every family’s home care needs.',
  body: () => [
    ...PARTS.map(p => sec(`whyus/${p}.html`)),
    // New section requested by McKenzie (12/18): FAQ between the testimonials and Helpful Guides.
    faq({ dark: true, h2: 'Questions About Choosing a Home Care Agency', sub: 'Answers to common questions about our caregivers, communication, and licensing.',
      help: 'Call to speak with our Care Manager, Monday through Friday, 9am to 5pm.', qs: FAQ.map(n => FAQS[n]) }),
    sec('whyus/12-blog.html'),
    sec('whyus/13-final-cta.html'),
  ].join('\n'),
};
