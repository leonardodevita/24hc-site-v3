// Testimonials (Figma 1136:3730). Hero with a featured review, masonry wall of reviews (Mobbin reference: Fruitful "People love Fruitful"),
// "Share Your Experience" and the uniform Final CTA. The 12 reviews are verbatim from the current /testimonials page.
// Photos next to named quotes and the video card are placeholders: replace with the real family photo or video, with consent.
import { sec, esc, btn, btnSecondary, finalCta } from '../../lib/compose.mjs';

const STARS = `<span class="tst-stars" role="img" aria-label="5 out of 5 stars">${'<img src="/v3/12-star-14.svg" alt="" width="16" height="16">'.repeat(5)}</span>`;
// [name, city, excerpt shown on the card, full review when the card has "Read more"]
const R = {
  sasha: ['Sasha N.', 'Winnetka', 'I love this company. I was having constant problems with theft from other places, and even worse at retirement homes, so a friend recommended me here. It’s been almost a year and my dad is happier than ever. The girls are so cheerful and there to do their job…', 'I love this company. I was having constant problems with theft from other places, and even worse at retirement homes, so a friend recommended me here. It’s been almost a year and my dad is happier than ever. The girls are so cheerful and there to do their job, not to watch t.v. I recommend to anyone looking for a safe and lively environment to give them a call.'],
  fikrat: ['Fikrat A.', 'Thousand Oaks', 'It is always hard to find someone who will take care of your family members as their own, but they taking good care of my grandma and I want to be really thankful for this!'],
  sheyla: ['Sheyla G.', 'Los Angeles', 'Allen is the best. We had a hard situation at home with our grandmother. I scoured the Internet looking for a home care agency, but allen was the most responsive. He came over and evaluated our grandmother for what she needed…', 'Allen is the best. We had a hard situation at home with our grandmother. I scoured the Internet looking for a home care agency, but allen was the most responsive. He came over and evaluated our grandmother for what she needed. He was very mindful of all our needs. Next he found a caregiver he thought would be a good match. My grandmother interviewed this caregiver and she was so satisified. Grandma was doubtful she would be satisfied but it’s been 3 weeks and she loves her caregiver. Allen thanks so much for helping our family.'],
  anastasiia: ['Anastasiia S.', 'Los Angeles', 'The new Los Angeles location is great. Very central and convenient to the west side and Beverly Hills. We’ve had a great ongoing partnership with 24 Hour Caregivers.'],
  ae: ['AE', 'Thousand Oaks', 'Spent two months looking for home care for my grandma in los angeles. All the companies either flake or charge an arm and a leg. These guys made my life so easy. Sincerely recommend.'],
  amir: ['Amir C.', 'Los Angeles', 'I am impressed by the care offered by the team to my wife. They started the care in 48 hours and were very punctual and compassionate in care.'],
  michail: ['Michail M', 'Los Angeles', 'Great caregivers and amazing customer service. They are the best in LA.'],
  steve: ['Steve K', 'Santa Clarita Valley', 'Extremely satisfied with 24 Hour Caregivers and the level of home care they provided. Would highly recommend to anyone looking for a caregiver for their loved one.'],
  felix: ['Felix K.', 'Los Angeles', 'My family and I couldn’t be happier with the service provided. We searched endlessly online and went through several companies to find help for our grandfathers difficult situation. Once we came across 24 hour caregivers, we knew that we were in great hands…', 'My family and I couldn’t be happier with the service provided. We searched endlessly online and went through several companies to find help for our grandfathers difficult situation. Once we came across 24 hour caregivers, we knew that we were in great hands. The evaluation process was a breeze. Everything was clear and to the point. The best part of it all was that Allen worked with us. He helped us solve our difficult schedule rather than just sit there, pile on some info and make a quick buck. At that point, we knew that our grandfather was in great hands. It has been several months since he’s been on service and it has been nothing but smooth sailing. Being the stubborn old man that my grandfather is, I have never seen him so satisfied with his caregiver. Thank you guys so much!!'],
  gerry: ['Gerry K.', 'Bennett, CO', '24 Hour Caregiver went above and beyond making sure that my mom and family were well taken care of during my mom’s terminal illness. Such kind and attentive staff. I don’t know what we would have done without them! Highly recommend.'],
  jacqueline: ['Jacqueline I.', 'Los Angeles', 'I was referred to 24Hour Caregivers when my grandfather’s lower back pain increasingly made daily life difficult. We were assigned a caregiver who spoke Russian (my grandfather’s native language) and took the time to become his friend…', 'I was referred to 24Hour Caregivers when my grandfather’s lower back pain increasingly made daily life difficult. We were assigned a caregiver who spoke Russian (my grandfather’s native language) and took the time to become his friend, something so important for someone who is living in a foreign country away from his community. Our caregiver is extremely responsive and flexible with her time, making my life so much easier. I can’t even begin to describe how important it is to have the right caregiver: I can actually focus on work knowing he is taken care of.'],
  leslie: ['Leslie L.R.', 'Palm Desert', '24 hour caregivers were a huge support us during a very stressful time. My husband was in a cycling accident and in the trauma hospital for 8 days. 24 hour caregivers sent Pedro, an experienced, confident and professional caregiver…', '24 hour caregivers were a huge support us during a very stressful time. My husband was in a cycling accident and in the trauma hospital for 8 days. 24 hour caregivers sent Pedro, an experienced, confident and professional caregiver who became a part of the care team and helped us relax under his considerate care. Pedro then offered caregiving at the rehab hospital and at home where we confident he knew just how to give care for each stage of my husbands recovery. we are very grateful to have had 24 hours care on board and would use them again if needed.'],
};
let n = 0;
const review = k => { const [name, city, ex, full] = R[k]; const id = 'tst-r' + (++n);
  return `<li class="tst-card" data-loc="${esc(city)}"><div class="tst-top">${STARS}<span class="tst-city">${esc(city)}</span></div><h3 class="tst-name">${esc(name)}</h3><p class="tst-body" id="${id}"${full ? ` data-ex="${esc(ex).replace(/"/g, '&quot;')}" data-full="${esc(full).replace(/"/g, '&quot;')}"` : ''}>${esc(ex)}</p>${full ? `<button type="button" class="tst-more" aria-expanded="false" aria-controls="${id}">Read more</button>` : ''}</li>`; };
const photo = (file, pos, quote, k, video) => { const [name, city] = R[k];
  return `<li class="tst-photo${video ? ' tst-photo--video' : ''}" data-loc="${esc(city)}"><img src="/v3/${file}" alt="" loading="lazy" style="object-position:${pos}">${video ? '<a class="tst-play" href="#" data-tbd aria-label="Play the video testimonial"><svg viewBox="0 0 14 16" width="14" height="16" aria-hidden="true"><path d="M0 0l14 8-14 8z" fill="currentColor"/></svg></a>' : ''}<blockquote class="serif tst-quote">“${esc(quote)}”</blockquote><p class="tst-by">${esc(name)} · ${esc(city)}</p></li>`; };
const COLS = [
  [review('sasha'), photo('hero-portrait.webp', '50% 30%', 'These guys made my life so easy.', 'ae'), review('amir'), review('steve')],
  [photo('hero-embrace.webp', '50% 30%', 'Allen is the best.', 'sheyla', true), review('fikrat'), review('jacqueline'), review('anastasiia')],
  [review('sheyla'), review('michail'), photo('hero-laugh.webp', '30% 30%', 'My dad is happier than ever.', 'sasha'), review('gerry')],
  [photo('hero-walk.webp', '60% 30%', 'We knew that we were in great hands.', 'felix'), review('felix'), review('ae'), review('leslie')],
];
const AREAS = ['Los Angeles', 'Thousand Oaks', 'Palm Desert', 'Pasadena', 'San Diego', 'Orange County'];

export default {
  route: '/testimonials',
  title: 'Home Care Testimonials | 24 Hour Caregivers',
  desc: 'What families are saying about our care. Reviews of 24 Hour Caregivers from families across California.',
  body: () => [
    // 03 · Hero with featured review
    sec('whyus/03-hero.html', $ => {
      $.cls('tst03').text('.why03-crumb span', 'Testimonials').text('.why00-eyebrow', 'Testimonials').text('h1', 'What Families Are Saying About Our Care');
      $.text('.why03-sub', 'Choosing in-home care is a big decision, and nothing matters more than trust. We’re honored to support seniors and families with compassionate, professional caregiving that brings peace of mind.');
      $.html('.why03-ctas', btn('Request Care') + btnSecondary('Leave a Review', '#share'));
      $.one('.why03-media').replaceWith(`<figure class="tst-feat"><span class="serif tst-feat-mark" aria-hidden="true">“</span><blockquote class="serif tst-feat-q">Marlene became an integral part of our family. Her professionalism and compassion gave my wife and me peace of mind knowing we always had someone to turn to.</blockquote><figcaption class="tst-feat-by"><span class="tst-feat-name"><b>David S.</b><span>Thousand Oaks</span></span>${STARS}</figcaption><p class="tst-feat-pill"><i aria-hidden="true"></i>150+ reviews from California families</p></figure>`);
    }),
    // 04 · Reviews wall
    `<section class="tst04" id="reviews" data-node-id="1137:3789">
  <div class="frame tst04-in">
    <h2 class="sr">Reviews from families</h2>
    <div class="tst-filters" role="group" aria-label="Filter reviews by location">
      <button type="button" class="tst-chip is-on" data-tst-filter="" aria-pressed="true">All reviews</button>
      ${AREAS.map(a => `<button type="button" class="tst-chip" data-tst-filter="${a}" aria-pressed="false">${a}</button>`).join('\n      ')}
    </div>
    <div class="tst-cols">
      ${COLS.map(c => `<ul class="tst-col">${c.join('\n        ')}</ul>`).join('\n      ')}
    </div>
    <p class="tst-empty" data-tst-empty role="status" hidden></p>
    <div class="tst-load">${btnSecondary('Load More Reviews', '#')}<p class="tst-count" data-tst-count>Showing 12 of 150+ reviews</p></div>
  </div>
</section>`.replace('<a class="btn btn--secondary" href="#">', '<a class="btn btn--secondary" href="#" data-tbd>'),
    // 05 · Share your experience
    `<section class="tst05" id="share" data-node-id="1137:3972">
  <div class="frame tst05-in">
    <div class="tst05-panel">
      <div class="tst05-copy"><h2 class="serif tst05-h2">Share Your Experience</h2><p class="tst05-p">[1 to 2 sentences from the current page: your story helps other families choose care with confidence.]</p></div>
      <div class="tst05-btns">
        <a class="tst05-btn" href="https://www.yelp.com/biz/24-hour-caregivers-los-angeles-7" target="_blank" rel="noopener"><span>Leave a review on Yelp</span>${STARS}</a>
        <a class="tst05-btn" href="https://search.google.com/local/writereview?placeid=ChIJb0Fg0zC7woARdrODaRU0xU4" target="_blank" rel="noopener"><span>Leave a review on Google</span>${STARS}</a>
      </div>
    </div>
  </div>
</section>`,
    finalCta({ h2: 'Ready for Support You Can Trust?', sub: '[1 sentence from the current page: care from a few hours a week to 24/7, with a Care Coordinator a call or a form away.]' }),
  ].join('\n'),
};
