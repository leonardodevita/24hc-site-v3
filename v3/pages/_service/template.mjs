// Service page template (Figma 966:5598 "Service Template · Iteration 5").
// renderService(data) returns the HTML of every section between the shared header and the shared footer.
// Each service page keeps its copy in v3/pages/svc-<key>/data.mjs; the layout lives only here and in v3/css/svc-*.css.
// Optional "w" values in the data are the text box widths of the Figma frame (they fix the line breaks of that page).

const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const w = n => (n ? ` style="width:${n}px"` : '');
const TEL = 'tel:+18666817778';
const PHONE = '(866) 681-7778';
const SMS = 'sms:+18188262448';

const btnPrimary = (label, href = '/care-request', cls = '') => `<a class="btn btn--primary${cls ? ' ' + cls : ''}" href="${href}"><span>${esc(label)}</span><i class="chip"><span class="ico"><img class="d" src="/v3/btn-arrow-up-right.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></i></a>`;
const btnSecondary = (label, href) => `<a class="btn btn--secondary" href="${href}"><span>${esc(label)}</span><span class="ico"><img class="d" src="/v3/btn-arrow-right-b.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></a>`;
const btnPhone = label => `<a class="btn btn--phone" href="${TEL}"><i class="chip"><span class="ico"><img class="d" src="/v3/btn-phone.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-phone-hover.svg" alt="" width="18" height="18"></span></i><span>${esc(label)}</span></a>`;
const orCall = () => `<p class="svc00-call"><span>or call</span><a href="${TEL}"><img src="/v3/08-icon-phone.svg" alt="" width="18" height="18"><span>${PHONE}</span></a></p>`;
const stars20 = '<img src="/v3/icon-star.svg" alt="" width="20" height="20">'.repeat(5);
const stars14 = '<img src="/v3/12-star-14.svg" alt="" width="14" height="14">'.repeat(5);
const ratings = cls => `<div class="${cls}">
        <p class="s03-rate" aria-label="4.9 out of 5 stars on Yelp"><span class="s03-stars">${stars20}</span><b>4.9</b><span class="s03-logo s03-logo--yelp"><img src="/v3/sheet-logos.png" alt="Yelp"></span></p>
        <p class="s03-rate" aria-label="4.9 out of 5 stars on Google"><span class="s03-stars">${stars20}</span><b>4.9</b><span class="s03-logo s03-logo--google"><img src="/v3/sheet-logos.png" alt="Google"></span></p>
        <span class="s03-logo s03-logo--bbb"><img src="/v3/sheet-logos.png" alt="BBB A+ Accredited Business"></span>
      </div>`;
const glow = (kind, left, top) => `<div class="svc00-glow svc00-glow--${kind}${kind === 'indigo' ? '' : ' svc00-glow--ellipse'}" style="left:${left}px;top:${top}px" aria-hidden="true"></div>`;
const checkCircle = tone => `<span class="svc00-cc" aria-hidden="true"><img src="/v3/svc-check-circle-${tone}.svg" alt=""></span>`;

// Tile icons. Line icons are the 24px glyphs of the frame; "brand" icons are the two-tone Brand Icons (962:3767) already used
// by the Home services tabs, with the artwork insets Figma gives for each symbol.
const LINE = { hand: 'svc-i-hand', utensils: 'svc-i-utensils', sparkles: 'svc-i-sparkles', car: 'svc-i-car', access: 'svc-i-access', pill: 'svc-i-pill' };
const BRAND = {
  overnight: ['06-icon-overnight', 'left:4.17%;top:6.7%;width:91.66%;height:86.6%'],
  companionship: ['06-icon-companionship', 'left:4.17%;top:15.65%;width:91.66%;height:68.7%'],
  'memory-care': ['06-icon-memory-care', 'left:7.16%;top:4.17%;width:85.68%;height:91.66%'],
  consultation: ['06-icon-consultation', 'left:4.16%;top:9.15%;width:91.68%;height:81.7%'],
  'care-plan': ['06-icon-care-plan', 'left:4.17%;top:4.27%;width:91.66%;height:91.46%'],
};
const tileIcon = name => LINE[name]
  ? `<span class="svc05-ico" aria-hidden="true"><img src="/v3/${LINE[name]}.svg" alt="" width="24" height="24"></span>`
  : `<span class="svc05-ico svc05-ico--brand" aria-hidden="true"><span><img src="/v3/${BRAND[name][0]}.svg" alt="" style="${BRAND[name][1]}"></span></span>`;
const tile = t => `<li class="svc05-tile">
          ${tileIcon(t.icon)}
          <h3 class="svc05-tile-h">${t.titleHtml || esc(t.title)}</h3>
          <p class="svc05-tile-p"${w(t.w)}>${esc(t.text)}</p>
        </li>`;

const SERVICES = {
  s24: ['24-Hour Home Care', '/services/24-hour-home-care'],
  comp: ['Home Care & Companion Care', '/services/home-care-and-companionship'],
  dem: ['Dementia & Alzheimer’s Care', '/services/dementia-and-alzheimers-care'],
  post: ['Post-Hospital Care', '/services/post-hospital-care'],
  resp: ['Respite Care', '/services/respite-care'],
  hosp: ['Hospice Care', '/services/hospice-care'],
};
const CITIES = ['Los Angeles', 'Pasadena', 'San Diego', 'Palm Desert', 'Orange County', 'Sherman Oaks', 'Santa Clarita Valley', 'Thousand Oaks', 'Redondo Beach', 'Beverly Hills', 'San Bernardino', 'Antelope Valley', 'Long Beach', 'Fresno', 'Santa Rosa', 'Bakersfield'];
const INSURERS = ['MetLife', 'Genworth', 'John Hancock', 'MassMutual', 'Mutual of Omaha', 'Bankers Life'];
const FACTORS = ['Condition-specific needs', 'Mobility needs', 'Personality', 'Language preference', 'Cultural fit', 'Gender preference', 'Interests and hobbies', 'Schedule'];
const TESTIMONIALS = [
  { text: 'I cannot thank this team enough for their care and compassion. They treated my mother with dignity, kept her comfortable, and helped us through one of the most difficult times in our lives. They were more than caregivers. They became part of our family.', name: 'John L.', from: 'Review on Yelp', w: 320 },
  { text: '24 Hour Caregivers made a real difference in my mother’s life, letting her keep her independence and quality of life. Their team is truly compassionate.', name: 'Emily', from: 'Los Angeles, CA', w: 310 },
  { text: 'Thanks to 24 Hour Caregivers, my father regained his confidence and social life. He laughs much more often and enjoys the hobbies he loves.', name: 'Sarah', from: 'Palm Desert, CA', w: 276 },
];
const quote = t => `<figure class="svc11-card">
          <div class="svc11-quote"><span class="svc11-mark serif" aria-hidden="true">&ldquo;</span><blockquote class="svc11-text" style="width:${t.w}px">${esc(t.text)}</blockquote></div>
          <figcaption class="svc11-author"><span class="svc11-avatar" aria-hidden="true">${t.name[0]}</span><span class="svc11-name"><b>${esc(t.name)}</b><span>${esc(t.from)}</span></span><span class="svc11-stars" role="img" aria-label="5 out of 5 stars">${stars14}</span></figcaption>
        </figure>`;
const photo = (file, alt) => `<div class="svc11-photo"><img src="/v3/${file}" alt="${esc(alt)}" loading="lazy"></div>`;

export default function renderService(d) {
  const { hero, about, fit, commit, signs, process: proc, match, ltc, faq, blog, areas, final } = d;
  const fitArt = light => light
    ? '<span class="svc06-art svc06-art--day" aria-hidden="true"><img src="/v3/svc-fit-ico-b.svg" alt="" style="left:4.81%;top:3.78%;width:90.38%;height:92.44%"></span>'
    : '<span class="svc06-art svc06-art--badge" aria-hidden="true"><img src="/v3/svc-fit-ico-a1.svg" alt="" style="left:5.42%;top:5.42%;width:89.58%;height:89.58%"><img src="/v3/svc-fit-ico-a2.svg" alt="" style="left:30.42%;top:5.51%;width:64.49%;height:56.16%"></span>';
  return `<section class="svc03" id="hero" data-node-id="966:5632">
  <div class="frame svc03-frame">
    <div class="svc03-glow" aria-hidden="true"></div>
    <div class="svc03-copy">
      <nav class="svc03-crumb" aria-label="Breadcrumb"><ol>
        <li><a href="/">Home</a><img src="/v3/svc-crumb-chev.svg" alt="" width="14" height="14"></li>
        <li><a href="/services">Services</a><img src="/v3/svc-crumb-chev.svg" alt="" width="14" height="14"></li>
        <li><span aria-current="page">${esc(d.crumb)}</span></li>
      </ol></nav>
      <h1 class="svc03-h1 serif"${w(hero.h1w)}>${esc(hero.h1)}</h1>
      <div class="svc03-text">
        <p class="svc03-sub"${w(hero.subw)}>${esc(hero.sub)}</p>
        <p class="svc03-body"${w(hero.bodyw)}>${esc(hero.body)}</p>
      </div>
      <ul class="svc03-assure">
        ${['Free consultation', 'No commitment', 'We respond within 24 hours'].map(t => `<li><i aria-hidden="true"><img src="/v3/svc-check-14.svg" alt="" width="14" height="14"></i>${t}</li>`).join('\n        ')}
      </ul>
      ${ratings('svc03-ratings')}
    </div>
    <div class="svc03-card" data-node-id="966:5693">
      <div class="svc03-photo"><img src="/v3/${hero.form.photo}" alt="${esc(hero.form.alt)}" width="576" height="220"></div>
      <form class="svc03-form" data-svc-form action="/care-request" method="get" novalidate>
        <h2 class="svc03-form-h serif">${esc(hero.form.head)}</h2>
        <p class="svc03-form-p"${w(hero.form.subw)}>${hero.form.subHtml || esc(hero.form.sub)}</p>
        <div class="svc03-row">
          <div class="svc03-field"><label for="svc-zip">ZIP code</label><input class="svc03-input" id="svc-zip" name="zip" type="text" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{5}" maxlength="5" placeholder="e.g. 90064" required></div>
          <div class="svc03-field"><label for="svc-who">Who needs care?</label><select class="svc03-input" id="svc-who" name="who" required><option value="" selected disabled hidden>Select one</option><option>My parent</option><option>My spouse</option><option>Myself</option><option>Someone else</option></select></div>
        </div>
        <div class="svc03-field"><label for="svc-phone">Phone number</label><input class="svc03-input" id="svc-phone" name="phone" type="tel" autocomplete="tel" placeholder="(555) 555-5555" required></div>
        <div class="svc03-field"><label for="svc-more">Tell us more</label><input class="svc03-input" id="svc-more" name="message" type="text" placeholder="What does your loved one need help with?"></div>
        <button class="btn btn--primary svc03-submit" type="submit"><span>Request A Call Back</span><i class="chip"><span class="ico"><img class="d" src="/v3/btn-arrow-up-right.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></i></button>
        <p class="svc03-fine"><img src="/v3/svc-lock.svg" alt="" width="14" height="14">Free and no obligation. We never share your information.</p>
        <div class="svc03-done" role="status" hidden>
          <p class="svc03-done-h">Thank you for your message. Our Care Manager will contact you soon.</p>
          <p class="svc03-done-p">We return calls Monday through Friday, 9am to 5pm. If this is an emergency, please contact your local emergency services.</p>
        </div>
      </form>
    </div>
  </div>
</section>
<section class="svc04" id="credibility" data-node-id="966:5709" aria-label="24 Hour Caregivers in numbers">
  <div class="frame svc04-frame">
    ${glow('accent', -260, 40)}
    ${glow('indigo', 900, -400)}
    <p class="svc04-item"><span class="svc04-num serif">19 yrs</span><span class="svc04-label">In business</span></p>
    <i class="svc04-div" aria-hidden="true"></i>
    <p class="svc04-item"><span class="svc04-num serif">5,000+</span><span class="svc04-label">Families served</span></p>
    <i class="svc04-div" aria-hidden="true"></i>
    <p class="svc04-item"><span class="svc04-num serif">24/7</span><span class="svc04-label">Hourly, overnight &amp; live-in care</span></p>
  </div>
</section>
<section class="svc05" id="included" data-node-id="966:5721">
  <div class="frame svc05-frame">
    <header class="svc05-head">
      <p class="svc00-eb">${esc(about.eyebrow)}</p>
      <h2 class="svc00-h2 svc05-h2 serif"${w(about.h2w)}>${esc(about.h2)}</h2>
      <p class="svc05-sub"${w(about.subw)}>${esc(about.sub)}</p>
    </header>
    <div class="svc05-row">
      <div class="svc05-big">
        <div class="svc05-big-bg" aria-hidden="true"><img src="/v3/${about.big.photo}" alt="" loading="lazy"></div>
        <h3 class="svc05-big-h serif"${w(about.big.tw)}>${esc(about.big.title)}</h3>
        <p class="svc05-big-p"${w(about.big.w)}>${esc(about.big.text)}</p>
      </div>
      <ul class="svc05-grid">
        ${about.tiles.slice(0, 4).map(tile).join('\n        ')}
      </ul>
    </div>
    <div class="svc05-row svc05-row--b">
      <ul class="svc05-row" style="width:auto">
        ${about.tiles.slice(4, 6).map(tile).join('\n        ')}
      </ul>
      <div class="svc05-cta">
        <h3 class="svc05-cta-h">Not sure what you need?</h3>
        <p class="svc05-cta-p"${w(about.cta.w)}>${esc(about.cta.text)}</p>
        ${btnPrimary('Request a Call Back', '#hero')}
      </div>
    </div>
  </div>
</section>
<section class="svc06" id="fit" data-node-id="966:5790">
  <div class="frame svc06-frame">
    ${glow('peach', 1040, 264)}
    <header class="svc06-head">
      <p class="svc00-eb">${esc(fit.eyebrow)}</p>
      <h2 class="svc00-h2 svc06-h2 serif">${esc(fit.h2)}</h2>
      <p class="svc06-sub">${esc(fit.sub)}</p>
    </header>
    <div class="svc06-cards">
      ${fit.cards.map((c, i) => `<article class="svc06-card${i % 2 ? ' svc06-card--light' : ''}">
        <div class="svc06-photo"><img src="/v3/${c.photo}" alt="${esc(c.alt)}" loading="lazy"${c.pos ? ` style="object-position:${c.pos}"` : ''}></div>
        <div class="svc06-body">
          <div class="svc06-top"><h3 class="svc06-title serif">${esc(c.title)}</h3>${fitArt(i % 2)}</div>
          <p class="svc06-lead">${esc(c.lead)}</p>
          <p class="svc06-best">${esc(c.best)}</p>
          <ul class="svc06-items">
            ${c.items.map(t => `<li>${checkCircle(i % 2 ? 'n1' : 'w1')}<span>${esc(t)}</span></li>`).join('\n            ')}
          </ul>
        </div>
      </article>`).join('\n      ')}
    </div>
    <div class="svc06-note">
      ${fit.notes.map(n => `<p>${n}</p>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="svc07" id="no-contract" data-node-id="966:5879">
  <div class="frame svc07-frame">
    <div class="s05-card">
      <div class="s05-copy">
        <p class="eyebrow s05-eyebrow">${esc(commit.eyebrow)}</p>
        <div class="s05-head">
          <h2 class="serif s05-title${commit.h2w ? '' : ' svc07-title'}"${commit.h2w && commit.h2w !== 512 ? w(commit.h2w) : ''}>${esc(commit.h2)}</h2>
          <p class="s05-body">${esc(commit.body)}</p>
        </div>
        <div class="s05-schedule">
          <p class="s05-schedule-label">Care that fits your schedule</p>
          <ul class="s05-chips">
            <li class="s05-chip"><span class="s05-ico s05-ico--24" aria-hidden="true"><img src="/v3/05-icon-hourly.svg" alt="" style="left:4.95%;top:4.17%;width:90.1%;height:91.66%"></span><span>Hourly</span></li>
            <li class="s05-chip"><span class="s05-ico s05-ico--24" aria-hidden="true"><img src="/v3/05-icon-overnight.svg" alt="" style="left:4.17%;top:6.7%;width:91.66%;height:86.6%"></span><span>Overnight</span></li>
            <li class="s05-chip"><span class="s05-ico s05-ico--24" aria-hidden="true"><img src="/v3/05-icon-live-in.svg" alt="" style="left:4.17%;top:4.65%;width:91.66%;height:90.7%"></span><span>Live-in</span></li>
            <li class="s05-chip"><span class="s05-ico s05-ico--24" aria-hidden="true"><img src="/v3/05-icon-24-hour.svg" alt="" style="left:4.17%;top:6.94%;width:91.66%;height:86.12%"></span><span>24-hour</span></li>
          </ul>
        </div>
        <div class="s05-actions">
          ${btnPrimary('Request Care')}
        </div>
      </div>
      <div class="s05-notice">
        <img class="s05-ring s05-ring--520" src="/v3/05-ring-520.svg" alt="" width="520" height="520" aria-hidden="true">
        <img class="s05-ring s05-ring--360" src="/v3/05-ring-360.svg" alt="" width="360" height="360" aria-hidden="true">
        <div class="s05-stat">
          <p class="s05-figure"><span class="serif s05-figure-num">24</span> <span class="serif s05-figure-unit">hours’ notice</span></p>
          <p class="s05-stat-text">That’s all it takes to change your schedule or end care.</p>
        </div>
        <ul class="s05-assurances">
          <li class="s05-assure"><span class="s05-ico s05-ico--36" aria-hidden="true"><img src="/v3/05-icon-consultation.svg" alt="" style="left:4.16%;top:9.15%;width:91.68%;height:81.7%"></span><span class="s05-assure-text">Free consultation</span></li>
          <li class="s05-assure"><span class="s05-ico s05-ico--36" aria-hidden="true"><img src="/v3/05-icon-no-contract.svg" alt="" style="left:12.58%;top:4.17%;width:74.84%;height:91.66%"></span><span class="s05-assure-text">No long-term contract</span></li>
          <li class="s05-assure"><span class="s05-ico s05-ico--36" aria-hidden="true"><img src="/v3/05-icon-agreement.svg" alt="" style="left:11.3%;top:4.17%;width:77.4%;height:91.66%"></span><span class="s05-assure-text s05-assure-text--narrow">You pay nothing until you sign the service agreement</span></li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section class="svc08" id="signs" data-node-id="966:5888">
  <div class="frame svc08-frame">
    <div class="svc08-intro">
      <p class="svc00-eb">${esc(signs.eyebrow)}</p>
      <h2 class="svc00-h2 svc08-h2 serif"${w(signs.h2w)}>${esc(signs.h2)}</h2>
      <p class="svc08-sub"${w(signs.subw)}>${esc(signs.sub)}</p>
      <div class="svc08-ctas">
        ${btnPrimary('Request Care')}
        ${orCall()}
      </div>
    </div>
    <ul class="svc08-list">
      ${signs.items.map(t => `<li>${checkCircle('n1')}<span>${esc(t)}</span></li>`).join('\n      ')}
    </ul>
  </div>
</section>
<section class="svc09" id="process" data-node-id="966:5946">
  <div class="frame svc09-frame">
    <div class="svc09-intro">
      <header class="svc09-head">
        <p class="svc00-eb svc00-eb--pad">${esc(proc.eyebrow)}</p>
        <h2 class="svc00-h2 svc09-h2 serif"${w(proc.h2w)}>${esc(proc.h2)}</h2>
        <div class="svc09-lead">
          <p>${esc(proc.sub)}</p>
          <p>${esc(proc.note)}</p>
        </div>
      </header>
      ${btnPrimary('Request Care')}
      ${orCall()}
      <p class="svc09-note">You can also send us a text at <a href="${SMS}">(818) 826-2448</a> for more information.</p>
      <figure class="vph vph--steps"><img src="/v3/16-article-copd.webp" alt="A Caregiver checking a client’s blood pressure at home" loading="lazy" width="1600" height="900"></figure>
    </div>
    <ol class="svc09-steps">
      ${proc.steps.map((s, i) => `<li class="svc09-step">
        <span class="svc09-num serif" aria-hidden="true">${i + 1}</span>
        <div class="svc09-card">
          <div class="svc09-top"><h3 class="svc09-title">${esc(s.title)}</h3><span class="svc09-tag">${esc(s.tag)}</span></div>
          <p class="svc09-text"${w(s.w)}>${esc(s.text)}</p>
        </div>
      </li>`).join('\n      ')}
    </ol>
  </div>
</section>
<section class="svc10" id="matching" data-node-id="966:6009">
  <div class="frame svc10-frame">
    ${glow('lav', -300, 215)}
    <header class="svc10-head">
      <p class="svc00-eb svc00-eb--pad">${esc(match.eyebrow)}</p>
      <h2 class="svc00-h2 svc10-h2 serif">${esc(match.h2)}</h2>
      <p class="svc10-sub">${esc(match.sub)}</p>
    </header>
    <div class="svc10-row">
      <div class="svc10-main">
        <div class="svc10-consider">
          <p class="svc10-lead">During your consultation, we consider:</p>
          <ol class="svc10-factors">
            ${FACTORS.map((f, i) => `<li><span class="svc10-n" aria-hidden="true">${i + 1}</span><span>${f}</span></li>`).join('\n            ')}
          </ol>
        </div>
        <div class="svc10-ctas">
          ${btnPrimary('Request Care')}
          ${btnPhone('Call ' + PHONE)}
        </div>
        <p class="svc10-note">Consultations are always free. You pay nothing until you sign the service agreement.</p>
      </div>
      <div class="svc10-profile" data-node-id="966:6057">
        <div class="svc10-photo"><img src="/v3/11-photo-marlene.jpg" alt="" width="400" height="400" loading="lazy"></div>
        <div class="svc10-who">
          <h3 class="svc10-name serif">[Caregiver name]</h3>
          <p class="svc10-meta">[Care type] · Caregiver since [year]</p>
        </div>
        <ul class="svc10-tags">${match.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="svc10-fit">
          <p class="svc10-fit-top"><span>Compatibility with your family</span><strong>Great fit</strong></p>
          <div class="svc10-bar" aria-hidden="true"><span></span></div>
          <ul class="svc10-checks">
            ${match.checks.map(t => `<li><i aria-hidden="true"><img src="/v3/11-icon-check.svg" alt="" width="12" height="12"></i><span>${esc(t)}</span></li>`).join('\n            ')}
          </ul>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="svc11" id="testimonials" data-node-id="966:6090">
  <div class="frame svc11-frame">
    ${glow('peach', 1040, 289)}
    <header class="svc11-head">
      <p class="svc00-eb svc00-eb--pill">Client testimonials</p>
      <h2 class="svc00-h2 svc11-h2 serif">Kind Words for Our Caregivers</h2>
      <p class="svc11-sub">See why families throughout California trust 24 Hour Caregivers.</p>
    </header>
    <div class="svc11-wall">
      <div class="svc11-col">
        ${quote(TESTIMONIALS[0])}
        ${photo('12-photo-together.webp', 'A Caregiver and a client sitting together by the pool, arms around each other')}
      </div>
      <div class="svc11-col svc11-col--low">
        ${photo('12-photo-companionship.webp', 'A Caregiver folding laundry in a client’s living room')}
        ${quote(TESTIMONIALS[1])}
      </div>
      <div class="svc11-col">
        ${quote(TESTIMONIALS[2])}
        ${photo('12-photo-reading.webp', 'A Caregiver reading the mail aloud on a patio')}
      </div>
    </div>
    <div class="svc11-foot">
      ${ratings('svc11-ratings')}
      ${btnSecondary('Read More Reviews', '/why-us')}
    </div>
  </div>
</section>
<section class="svc12" id="insurance" data-node-id="966:6196">
  <div class="frame svc12-frame">
    ${glow('accent', 1040, 234)}
    ${glow('indigo', -300, -400)}
    <div class="svc12-card">
      <div class="svc12-text">
        <p class="svc00-eb">${esc(ltc.eyebrow)}</p>
        <h2 class="svc12-h2 serif"${w(ltc.h2w)}>${esc(ltc.h2)}</h2>
        <p class="svc12-body"${w(ltc.bodyw)}>${esc(ltc.body)}</p>
        <a class="svc12-link" href="/#insurance"><span>Learn how we help with claims</span><img src="/v3/svc-ltc-arrow.svg" alt="" width="18" height="18"></a>
        <p class="svc12-note">Coverage and reimbursement depend on your policy.</p>
      </div>
      <ul class="svc12-logos" aria-label="Long-term care insurers we work with">
        ${INSURERS.map((n, i) => `<li><img src="/v3/13-insurer-${i + 1}.png" alt="${n}" loading="lazy"></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>
<section class="svc13" id="faq" data-node-id="966:6217">
  <div class="frame svc13-frame">
    ${glow('lav', -300, 149.5)}
    <div class="svc13-left">
      <p class="svc00-eb svc13-eb">${esc(faq.eyebrow)}</p>
      <h2 class="svc00-h2 svc13-h2 serif"${w(faq.h2w)}>${esc(faq.h2)}</h2>
      <p class="svc13-sub"${w(faq.subw)}>${esc(faq.sub)}</p>
      <figure class="vph vph--faq"><img src="/v3/06-photo-companion.webp" alt="A Caregiver organising medication in the kitchen" loading="lazy" width="1600" height="900"></figure>
      <div class="svc13-help">
        <h3 class="svc13-help-h">Still have questions?</h3>
        <p class="svc13-help-p">Call to speak with our Care Manager, Monday through Friday, 9am to 5pm.</p>
        ${btnPhone(PHONE)}
      </div>
    </div>
    <div class="svc13-acc" data-s15-accordion>
      ${faq.questions.map((q, i) => `<div class="svc13-item s15-item${i ? '' : ' is-open'}">
        <h3 class="svc13-q"><button class="svc13-btn s15-btn" type="button" id="svc-q${i + 1}" aria-expanded="${i ? 'false' : 'true'}" aria-controls="svc-a${i + 1}"><span class="svc13-qt">${esc(q)}</span><span class="svc13-toggle" aria-hidden="true"><img class="svc13-plus" src="/v3/svc-faq-plus.svg" alt="" width="16" height="16"><img class="svc13-minus" src="/v3/svc-faq-minus.svg" alt="" width="16" height="16"></span></button></h3>
        <div class="svc13-panel" id="svc-a${i + 1}" role="region" aria-labelledby="svc-q${i + 1}"><div class="svc13-panel-in"><div class="svc13-a"><!-- CONTENT GAP: the copy document has no answers yet; this is the placeholder text of the Figma frame --><p data-pending>[Placeholder] Answer pending from the core FAQ set.</p></div></div></div>
      </div>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="svc14" id="guides" data-node-id="966:6266">
  <div class="frame svc14-frame">
    ${glow('peach', 1040, 334)}
    <div class="svc14-header">
      <header class="svc14-head">
        <p class="svc00-eb svc00-eb--pill">${esc(blog.eyebrow)}</p>
        <h2 class="svc00-h2 svc14-h2 serif">${esc(blog.h2)}</h2>
        <p class="svc14-sub">Practical advice from our Care Team, from the 24 Hour Caregivers blog.</p>
      </header>
      ${btnSecondary('See More Articles', '/blog')}
    </div>
    <div class="svc14-cards">
      ${blog.posts.map(p => `<a class="svc14-card" href="${p.href || '/blog/sundowning-in-dementia'}">
        <span class="svc14-img"><img src="/v3/${p.img}" alt="" loading="lazy"></span>
        <span class="svc14-body">
          <span class="svc14-tag">${esc(p.tag)}</span>
          <span class="svc14-title serif">${esc(p.title)}</span>
          <span class="svc14-excerpt">${esc(p.excerpt)}</span>
          <span class="svc14-meta"><span class="svc14-date">${esc(p.date)}</span><span class="svc14-read">Read article</span><img src="/v3/16-icon-arrow.svg" alt="" width="18" height="18"></span>
        </span>
      </a>`).join('\n      ')}
    </div>
    <nav class="svc14-related" aria-label="Related services">
      <span class="svc14-related-l">Related services:</span>
      ${blog.related.map(k => `<a href="${SERVICES[k][1]}">${esc(SERVICES[k][0])}</a>`).join('\n      ')}
    </nav>
  </div>
</section>
<section class="svc15" id="areas" data-node-id="966:6290">
  <div class="frame svc15-frame">
    ${glow('accent', -260, 320)}
    ${glow('indigo', 900, -400)}
    <header class="svc15-head">
      <p class="svc00-eb svc00-eb--pill svc15-eb">${esc(areas.eyebrow)}</p>
      <h2 class="svc00-h2 svc15-h2 serif"${w(areas.h2w)}>${esc(areas.h2)}</h2>
      <p class="svc15-sub">${esc(areas.body)}</p>
    </header>
    <ul class="svc15-links${areas.prefix.length > 9 ? ' svc15-links--wide' : ''}">
      ${CITIES.map(c => `<li><a href="/locations/pasadena"><span>${esc(areas.prefix)} in ${c}</span><img src="/v3/svc-ltc-arrow.svg" alt="" width="18" height="18"></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>
<section class="svc16" id="final-cta" data-node-id="966:6347">
  <div class="frame svc16-frame">
    <header class="svc16-head">
      <p class="svc00-eb svc00-eb--pad">${esc(final.eyebrow)}</p>
      <h2 class="svc16-h2 serif"${w(final.h2w)}>${esc(final.h2)}</h2>
      <p class="svc16-lead">You don’t have to do this alone. Our Care Team is a phone call or a click away.</p>
    </header>
    <div class="svc16-paths">
      <div class="svc16-path svc16-path--call" data-node-id="966:6355">
        <div class="svc16-bg" aria-hidden="true"><img src="/v3/18-path-call.webp" alt="" loading="lazy"></div>
        <span class="svc16-ico" aria-hidden="true"><img src="/v3/svc-cta-phone.svg" alt="" width="28" height="28"></span>
        <h3 class="svc16-title serif">Call Our Office</h3>
        <p class="svc16-text">Talk to our Care Manager, Monday through Friday, 9am to 5pm.</p>
        <a class="svc16-phone serif" href="${TEL}">${PHONE}</a>
        ${btnPrimary('Call Now', TEL)}
      </div>
      <div class="svc16-path" data-node-id="966:6364">
        <div class="svc16-bg" aria-hidden="true"><img src="/v3/18-path-form.webp" alt="" loading="lazy"></div>
        <span class="svc16-ico svc16-ico--soft" aria-hidden="true"><img src="/v3/svc-cta-callback.svg" alt="" width="26" height="26"></span>
        <h3 class="svc16-title serif">Complete the Care Request Form</h3>
        <p class="svc16-text svc16-text--sm">Answer a few questions, and we’ll call you within 24 hours.</p>
        ${btnPrimary('Request Care')}
      </div>
    </div>
    <p class="svc16-note">Free consultation. No commitment. You pay nothing until you sign the service agreement.</p>
  </div>
</section>`;
}
