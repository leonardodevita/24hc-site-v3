import { sec, faq } from '../../lib/compose.mjs';
import { FAQS } from '../../lib/faqs-1217.mjs';

// FAQ set of the copy doc (12/17/2026). The FAQ is light here because the dark Veterans banner comes right before it.
const FAQ = ['1.1', '2.1', '2.2', '2.4', '2.5', '2.8', '2.13', '2.14', '3.1', '5.1', '5.5', '7.9'];
const PARTS = ['02-hero', '03-services', '04-schedules', '04z-photo', '05-no-contract', '06-insurance', '07-testimonials'];

export default {
  route: '/services',
  title: 'Home Care Services for Seniors | 24 Hour Caregivers',
  desc: 'Explore in-home care services in California: 24-hour and live-in care, companion care, dementia care, post-hospital care, respite care, and hospice support.',
  body: () => [
    ...PARTS.map(p => sec(`hub/${p}.html`)),
    sec('home/12z-veterans.html'),
    faq({ h2: 'In-Home Care FAQ', sub: 'Answers to common questions about services, scheduling, and caregivers.', help: 'Call to speak with our Care Manager, Monday through Friday, 9am to 5pm.', qs: FAQ.map(n => FAQS[n]) }),
    sec('hub/09-blog.html'),
    sec('hub/10-areas.html'),
    sec('hub/11-final-cta.html'),
  ].join('\n'),
};
