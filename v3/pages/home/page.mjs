import { sec, areas } from '../../lib/compose.mjs';
// The map section is the shared city picker (hub/10-areas).
const PARTS = ['03-hero', '04-stats', '05-no-contract', '06-services', '07-different', '07z-photo', '08-how-it-works', '09-caregivers', '10-team', '11-compatibility', '12-testimonials', '12z-veterans', '13-insurance', '14-founder', '15-faq', '16-blog', '18-final-cta'];
export default {
  route: '/',
  title: 'In-Home Care & Caregivers in California | 24 Hour Caregivers',
  desc: 'Nonmedical in-home care for California seniors: part-time, live-in, and 24-hour caregivers matched to your family. Family-owned since 2008. Free consultation.',
  body: () => [...PARTS.filter(p => p < '17').map(p => sec(`home/${p}.html`)), areas(), sec('home/18-final-cta.html')].join('\n'),
};
