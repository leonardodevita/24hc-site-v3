// Links to pages this prototype does not include yet (other cities, blog articles, job pages) open the page the client
// already has on the live site, in a new tab. Slugs come from the copy docs and were checked on the live site on 2026-12-22.
// Whatever has no live page either keeps data-tbd (v3/js/tbd.js). When a page gets built, remove its slug here.
import { parse } from 'node-html-parser';
const LIVE = 'https://www.24hourcaregivers.com';
const slug = c => c.toLowerCase().replace(/ /g, '-');
const CITIES = ['Thousand Oaks', 'Los Angeles', 'Pasadena', 'San Diego', 'Palm Desert', 'Orange County', 'Sherman Oaks', 'Santa Clarita Valley', 'Redondo Beach', 'Beverly Hills', 'San Bernardino', 'Antelope Valley', 'Long Beach', 'Fresno', 'Santa Rosa', 'Bakersfield',
  'South Pasadena', 'San Marino', 'Sierra Madre', 'Arcadia', 'Monrovia', 'San Gabriel Valley', 'San Gabriel', 'Temple City', 'Rosemead', 'Monterey Park', 'Azusa', 'Baldwin Park', 'Bradbury', 'City of Industry', 'Covina', 'Diamond Bar', 'Duarte', 'South El Monte', 'El Monte', 'Glendora', 'Irwindale', 'La Puente', 'Pomona', 'San Dimas', 'Walnut', 'West Covina'];
const JOBS = { 'Thousand Oaks': 1, Pasadena: 1, 'San Diego': 1, 'Palm Desert': 1, 'Orange County': 1, 'Sherman Oaks': 1, 'Santa Clarita Valley': 'santa-clarita', 'Redondo Beach': 1, Fresno: 1, 'Santa Rosa': 1 };
const ARTICLES = {
  'Can Someone With Congestive Heart Failure Live Alone?': 'can-someone-with-congestive-heart-failure-live-alone',
  'Dementia Wandering: How to Keep Someone Safe': 'dementia-wandering',
  'The 4 Stages of COPD': '4-stages-of-copd',
  'How to Choose a Home Care Agency': 'questions-to-ask-home-care-agency',
  'Home Care vs. Home Health Care': 'home-care-vs-home-health-care-difference',
  'Caring for Aging Parents: A Complete Planning Checklist': 'caring-for-aging-parents-checklist',
  'Live-In Care vs. 24-Hour Care': 'live-in-care-vs-24-hour-care',
  'Is Live-In Care Still Enough?': 'is-live-in-care-still-enough',
  'Does Long-Term Care Insurance Cover 24-Hour Care?': 'does-long-term-care-insurance-cover-24-hour-care',
  'More Than Just Company': 'benefits-of-companionship-for-seniors',
  'Signs Your Parent Should No Longer Live Alone': 'signs-parent-should-no-longer-live-alone',
  'Daily Routine for Someone With Dementia': 'daily-routine-for-someone-with-dementia',
  'The 7 Stages of Dementia Explained': 'the-7-stages-of-dementia',
  'Hospital Discharge Checklist': 'hospital-discharge-checklist-for-families',
  'How Long Should Seniors Receive Home Care After Surgery?': 'how-long-home-care-after-surgery',
  'Post Hospital Home Care Benefits': 'post-hospital-home-care-california',
  '10 Signs of Caregiver Burnout': 'signs-of-caregiver-burnout',
  'Understanding the Role of Respite Care': 'understanding-respite-care-for-family-caregivers',
  'How to Talk to a Parent Who Refuses Help': 'how-to-talk-to-a-parent-who-refuses-help',
  'Palliative Care vs. Hospice Care': 'palliative-care-vs-hospice-care-options',
  'Does Hospice Cover 24 Hour In-Home Care': 'does-hospice-cover-24-hour-home-care',
  'Hospice Care: A Compassionate Choice': 'hospice-care-a-compassionate-choice-for-end-of-life-support',
  'Medicare vs. Medicaid vs. Long-Term Care Insurance': 'medicare-vs-medicaid-vs-long-term-care-insurance-for-home-care',
  'When Is It Time to Get a Caregiver': 'when-to-get-caregiver-for-elderly-parent',
  'How Long Can an Elderly Person Live Alone?': 'how-long-can-elderly-person-live-alone',
  'What to Do When an Elderly Parent Can No Longer Walk': 'elderly-parent-can-no-longer-walk',
  'How to Get Approved for Long-Term Care Insurance Benefits': 'how-to-qualify-for-long-term-care-insurance-benefits',
  'How to Activate Long-Term Care Insurance': 'how-to-activate-long-term-care-insurance',
  'Free Assignment of Benefits Form': 'long-term-care-insurance-assignment-of-benefits-form',
  'How to Care for Someone With COPD at Home': 'how-to-care-for-someone-with-copd-at-home',
  'How to Care for Someone After a Stroke': 'how-to-care-for-someone-after-a-stroke',
  '20 Things Not to Say to Someone With Dementia': '20-things-not-to-say-to-someone-with-dementia',
  'Grand Opening in Pasadena': 'home-care-pasadena-opening',
};
const norm = t => t.replace(/&amp;/g, '&').replace(/&[a-z]+;|&#\d+;/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
const articles = t => [...new Set(Object.keys(ARTICLES).filter(k => norm(t).includes(norm(k))).map(k => ARTICLES[k]))];
const byLength = [...CITIES].sort((a, b) => b.length - a.length);

export function liveUrl(a) {
  const text = a.text.replace(/\s+/g, ' ').trim(), label = `${text} ${a.getAttribute('aria-label') || ''}`.trim();
  // an article: its own label, or the title of the card it sits in (image and "Read article" links)
  let hit = articles(label);
  if (!hit.length && /^(Read article|Read the guide)?$/i.test(label)) for (let n = a.parentNode; n && n.tagName !== 'SECTION' && !hit.length; n = n.parentNode) hit = articles(n.text);
  if (hit.length === 1) return `${LIVE}/blog/${hit[0]}`;
  const jobs = /\bJobs\b|\bPositions\b/.test(text);
  const city = byLength.find(c => text.startsWith(c) || text.endsWith(' in ' + c)) || (jobs && byLength.find(c => text.includes(c)));
  if (!city) return null;
  if (jobs) return JOBS[city] ? `${LIVE}/${JOBS[city] === 1 ? slug(city) : JOBS[city]}/jobs` : null;
  return `${LIVE}/${slug(city)}`;
}
export function liveLinks(html) {
  if (!html.includes('data-tbd')) return html;
  const root = parse(html, { comment: true });
  for (const a of root.querySelectorAll('a[data-tbd]')) {
    const url = liveUrl(a);
    if (!url) { a.setAttribute('href', '#'); continue; }
    a.removeAttribute('data-tbd'); a.setAttribute('href', url); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener');
  }
  return root.toString();
}
