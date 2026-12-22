// Careers · Los Angeles Jobs (Figma 1099:2911). Jobs page template: one per Service Area, not in the menu.
// Same content as the current /los-angeles/jobs page. Hero, requirements and notice reuse the Careers sections; benefits, role and apply are its own.
import { sec, esc, btn, eyebrow } from '../../lib/compose.mjs';

const APPLY = '/caregiver-application';
const AREA = 'Los Angeles';
const BENEFITS = [
  ['car-05-dollar.svg', '', 'Competitive Pay', 'At 24 Hour Caregivers, we deeply value our team and ensure competitive pay above the minimum wage. We offer fair wages based on experience, acknowledging the unique skills and dedication of our caregivers. Our comprehensive compensation package is designed to recognize and reward the commitment and expertise that our caregivers bring to their crucial roles.'],
  ['why-05-users.svg', 'peach', 'Friendly Working Environment', `Join a supportive and upbeat team at 24 Hour Caregivers! We nurture a friendly atmosphere where teamwork and mutual respect come first. Our team is committed to creating a welcoming space where everyone feels valued and appreciated. Experience professional growth and find purpose in your work with us. Inquire today about caregiver jobs available in ${AREA}.`],
  ['car-05-calendar.svg', 'lav', 'Flexible Scheduling', 'We highly value the importance of work-life balance. That’s why we provide flexible scheduling options to fit your lifestyle, offering both day and night shifts. We are committed to collaborating with you to find the ideal schedule that meets your needs and preferences, ensuring you maintain a healthy equilibrium between work and personal life.'],
  ['why-05-book.svg', 'soft', 'Ongoing Training', 'We are dedicated to maintaining high standards and enhancing our caregivers’ education. That’s why we’re partnering with CareAcademy, the nation’s largest online care training provider, to ensure every one of our caregivers receives the best training and education in the industry. Want to know more? Visit CareAcademy and explore a variety of resources designed to support and empower senior caregivers.'],
];
const DUTIES = [
  ['Support around the home', 'Support patients by providing housekeeping and laundry services; shopping for food and other household requirements; preparing and serving meals and snacks; running errands.'],
  ['Personal care', 'Assist patients by providing personal services, such as, bathing, dressing, and grooming.'],
  ['Transportation', 'Help with transportation and driving appointments.'],
  ['Monitoring wellbeing', 'Monitor patient condition by observing physical and mental condition, intake and output, and exercise.'],
  ['Companionship', 'Offer Companionship to seniors and those with disabilities.'],
];
const REQUIREMENTS = ['Minimum of one year of caregiving experience', 'Active registration with the Home Care Services Bureau (HCSB)', 'Valid California driver’s license or state ID', 'Physical exam completed within the last year', 'Tuberculosis (TB) test or chest X-ray results', 'Successful live-scan fingerprint background check'];

export default {
  route: '/los-angeles/jobs',
  title: 'Caregiver Jobs in Los Angeles | 24 Hour Caregivers',
  desc: 'Join 24 Hour Caregivers in Los Angeles. Competitive pay, flexible day and night shifts, and ongoing CareAcademy training for our Caregivers.',
  body: () => [
    // 03 · Hero
    sec('careers/03-hero.html', $ => {
      $.cls('job03');
      $.html('.car03-crumb', `<a href="/">Home</a><img src="/v3/why-03-chev.svg" alt="" width="14" height="14"><a href="/careers">Careers</a><img src="/v3/why-03-chev.svg" alt="" width="14" height="14"><span aria-current="page">${AREA} Jobs</span>`);
      $.text('h1', `Join 24 Hour Caregivers in ${AREA}`);
      $.one('.car03-sub').replaceWith(`<div class="job03-sub"><p>Do you love helping others and have a passion for caregiving?</p><p>At 24 Hour Caregivers, we are always looking for skilled and compassionate caregivers to join our team. As part of our ${AREA} home care agency, you’ll receive on-going training, support, and competitive compensation for your invaluable services. View our available caregiver jobs today, and make a difference in the lives of those who need it most.</p><p>Ready to apply for caregiver jobs in ${AREA}? Explore our home care jobs and start your application now.</p></div>`);
      $.hrefs('.car03-ctas .btn--primary', APPLY).count('.car03-perks li', 3);
    }),
    // 05 · Benefits (dark bento)
    `<section class="job05" id="benefits" data-node-id="1099:3030">
  <div class="frame job05-in">
    <i class="job05-glow" aria-hidden="true"></i>
    <header class="job05-head">
      <div class="job05-head-tx">${eyebrow('Benefits', 'job-eyebrow--dk')}<h2 class="serif job05-h2">Caregiver Job Benefits in ${AREA}</h2></div>
      ${btn('Start Application', APPLY)}
    </header>
    <div class="job05-row">
      <div class="job05-photo"><img src="/v3/car-03-photo.jpg" alt="A caregiver from the 24 Hour Caregivers team" width="400" height="812" loading="lazy"></div>
      <ul class="job05-grid">
        ${BENEFITS.map(([ico, tone, t, d]) => `<li class="job05-card${tone ? ' job05-card--' + tone : ''}"><span class="job05-ico" aria-hidden="true"><img src="/v3/${ico}" alt="" width="26" height="26"></span><h3 class="job05-t">${esc(t)}</h3><p class="job05-d">${esc(d)}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>`,
    // 06 · The role
    sec('careers/06-role.html', $ => {
      $.cls('job06');
      $.one('.car06-photo').replaceWith(`<div class="job-arch" data-deco><i class="job-arch-back" aria-hidden="true"></i><div class="job-arch-photo"><img src="/v3/06-photo-hospice.webp" alt="A caregiver at work in a client’s home" width="500" height="620" loading="lazy"></div><i class="deco-dot job-arch-dot" aria-hidden="true"></i><i class="deco-ring job-arch-ring" aria-hidden="true"></i></div>`);
      $.text('.why00-h2', 'Duties and Responsibilities').remove('.car06-lead').count('.car06-list > li', DUTIES.length);
      const icons = ['car-06-home.svg', 'car-06-hand.svg', 'car-06-car.svg', 'car-06-eye.svg', 'car-06-heart.svg'];
      $.all('.car06-list > li').forEach((li, i) => { li.querySelector('img').setAttribute('src', '/v3/' + icons[i]); li.querySelector('h3').set_content(esc(DUTIES[i][0])); const p = li.querySelector('p'); p.removeAttribute('style'); p.set_content(esc(DUTIES[i][1])); });
    }),
    // 07 · Requirements (dark)
    sec('_legacy/car07-requirements.html', $ => {
      $.cls('dk job07').text('.car07-h2', 'Our Requirements').remove('.car07-lead').hrefs('.btn--primary', APPLY).count('.car07-list > li', REQUIREMENTS.length);
      $.all('.car07-list > li').forEach((li, i) => { const ck = li.querySelector('.car07-ck').toString(); li.set_content(ck + esc(REQUIREMENTS[i])); });
    }),
    // 11 · Apply (CTA)
    `<section class="job11" id="apply" data-node-id="1099:3339">
  <div class="frame job11-in">
    <i class="job11-glow job11-glow--accent" aria-hidden="true"></i><i class="job11-glow job11-glow--indigo" aria-hidden="true"></i>
    <div class="job11-copy">
      ${eyebrow('Apply now')}
      <h2 class="serif why00-h2 job11-h2">Apply For a Caregiver Job in ${AREA} Today</h2>
      <div class="job11-p"><p>If you’re ready to begin a rewarding career where your compassion truly matters, we’d love to hear from you. Join 24 Hour Caregivers in ${AREA} and become part of a trusted agency that’s changing lives through kindness and professionalism.</p><p>Apply today to explore caregiver jobs and home care jobs in ${AREA} and start making a meaningful difference in your community.</p></div>
      ${btn('Click Here To Apply', APPLY)}
    </div>
    <div class="job-leaf" data-deco><i class="job-leaf-back" aria-hidden="true"></i><div class="job-leaf-photo"><img src="/v3/06-photo-hospice.webp" alt="A caregiver helping around a client’s home" width="520" height="480" loading="lazy"></div><i class="deco-dot job-leaf-dot" aria-hidden="true"></i></div>
  </div>
</section>`,
    // 12 · Job posting notice
    sec('careers/12-notice.html', $ => $.html('.car12-tx p', 'We have received reports of job postings advertising remote data entry positions at 24 Hour Caregivers. 24 Hour Caregivers does not currently offer remote data entry positions. Any e-mail from our company would be from a .com e-mail address and 24 Hour Caregivers is plural. If you have any questions about job postings, please contact at <a href="mailto:support@24hourcaregivers.com">support@24hourcaregivers.com</a>')),
  ].join('\n'),
};
