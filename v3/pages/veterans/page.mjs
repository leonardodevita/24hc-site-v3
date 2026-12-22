// Veterans Home Care Program. Copy: Allen Tahir's email of 2026-12-17 ("new service: Home Care program for Veterans").
// Design: premium and quietly patriotic. One motif carries the page: the three-stripe service ribbon (orange, cream, indigo) of the program banner.
// No VA logos, seals, medals or insignia anywhere, photos included. Photos made with Magnific: assets/v3/d22-vets-*.webp. Styles: v3/css/zzzz-vets.css.
import { esc, btn, btnSecondary, btnInverse, btnPhone, crumbs, faq, areas, finalCta, TEL } from '../../lib/compose.mjs';

const eb = t => `<p class="vt-eyebrow">${esc(t)}</p>`;
const pic = (f, alt, w, h, cls = '', lazy = true) => `<img${cls ? ` class="${cls}"` : ''} src="/v3/d22-vets-${f}.webp" alt="${esc(alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy" decoding="async"' : ' fetchpriority="high"'}>`;
const bi = (k, s = 32) => `<img src="/v3/bi-${k}.svg" alt="" width="${s}" height="${s}" loading="lazy">`;
const ribbon = '<i class="vt-ribbon" aria-hidden="true"></i>';
const p = t => `<p>${esc(t)}</p>`;
const li = t => `<li>${esc(t)}</li>`;
const more = (label, href) => `<a class="vt-more" href="${href}"><span>${esc(label)}</span><img src="/v3/svc-ltc-arrow.svg" alt="" width="18" height="18"></a>`;
const out = (label, href) => `<a class="np-link" href="${href}" target="_blank" rel="noopener">${esc(label)} <span aria-hidden="true">→</span></a>`;

// 1 · Hero: the porch photo runs edge to edge, trust bar on its lower edge
const hero = `<section class="vt1 dk" id="hero">
  ${pic('hero', 'An older veteran laughing with his caregiver on the front porch of his home', 2000, 1131, 'vt1-bg', false)}
  <div class="frame vt1-in">
    <div class="vt1-copy">
      ${crumbs([['Home', '/'], ['Services', '/services'], ['Veterans Program']], true)}
      ${eb('Proudly honoring those who served')}
      <h1 class="serif vt1-h1">You Served Our Country. <span>Now Let Us Serve You.</span></h1>
      <p class="vt1-lead">Compassionate, personalized in-home care for veterans who deserve to age with dignity, independence, and comfort in the place they call home.</p>
      <p class="vt1-p">As a family-owned home care agency serving California since 2008, we are proud to offer qualifying veterans a <b>15% discount on eligible home care services</b> through our independent Veterans Home Care Program.</p>
      <div class="vt-cta">${btn('Request Veterans Care')}${btnPhone('Call (866) 681-7778')}</div>
      <p class="vt1-fine">An independent program offered by 24 Hour Caregivers. Not affiliated with or funded by the U.S. Department of Veterans Affairs.</p>
    </div>
  </div>
  <div class="vt1-bar">${ribbon}<ul class="frame">${[['hospice', 'Family-Owned Since 2008'], ['license', 'Licensed, Bonded & Insured'], ['employee-badge', '100% W-2 Caregivers'], ['matching', 'Personalized Caregiver Matching']].map(([k, t]) => `<li><i aria-hidden="true"><img src="/v3/bi-${k}.svg" alt="" width="32" height="32"></i><span>${esc(t)}</span></li>`).join('')}</ul></div>
</section>`;

// 2 · Commitment: set like a letter, portrait with the ribbon on its edge
const commitment = `<section class="vt2" id="commitment"><div class="frame vt2-in">
  <div class="vt2-media">${pic('portrait', 'A retired serviceman at home, with a photo from his years of service on the shelf behind him', 1100, 1375)}<i class="vt-ribbon vt-ribbon--v" aria-hidden="true"></i></div>
  <div class="vt2-copy">
    ${eb('Our way of giving back')}
    <h2 class="serif vt-h2">The Care You Deserve. <br>The Independence You’ve Earned.</h2>
    <p class="vt2-lead">At 24 Hour Caregivers, we recognize the dedication, courage, and sacrifices made by the men and women who have served our country.</p>
    <div class="vt2-body">
      <div>${p('We established our Veterans Home Care Program as our way of expressing gratitude and making professional in-home care more accessible and affordable for veterans.')}${p('Whether you need assistance with everyday activities, are recovering from surgery, or require around-the-clock support, our care team is here to help you continue living comfortably and independently at home.')}</div>
      <div>${p('Our Veterans Home Care Program is a private initiative created and funded by 24 Hour Caregivers. It is not part of a government-funded program or affiliated with the U.S. Department of Veterans Affairs (VA).')}${p('However, we understand that many veterans may qualify for additional benefits. If you or your family need assistance exploring these resources, we would be happy to help connect you with a VA representative.')}</div>
    </div>
    <p class="serif vt2-close">Because caring for those who served our country is more than a responsibility. It is a privilege.</p>
  </div>
</div></section>`;

// 3 · Discount: the figure is the design; benefits on a program card
const BENEFITS = ['15% discount on eligible home care services', 'Free, no-obligation care consultation', 'Personally matched, professionally screened caregivers', 'Flexible care schedules based on your individual needs', 'Opportunity to meet your caregiver before services begin', 'No long-term service commitment', 'Dedicated support from our care team', 'Assistance connecting with VA representatives for additional resources'];
const discount = `<section class="vt3 dk" id="discount"><div class="frame vt3-in">
  <div class="vt3-copy">
    ${eb('A thank you for your service')}
    <h2 class="serif vt3-h2"><span class="vt3-fig">15%</span> <span class="vt3-off">Off Home Care Services for Veterans</span></h2>
    <p class="vt3-lead">Your service made a difference. Now let us make a difference in your life.</p>
    ${p('As a token of our appreciation, 24 Hour Caregivers proudly offers qualifying veterans a 15% discount on eligible home care services.')}
    ${p('Our Veterans Home Care Program provides the same personalized care, professional caregiver standards, and dedicated support that California families have trusted since 2008.')}
  </div>
  <div class="vt3-card">
    ${ribbon}
    <h3 class="serif">Your Program Benefits</h3>
    <ul>${BENEFITS.map(li).join('')}</ul>
    <p class="vt3-note">You do not need to qualify for government-funded VA benefits to be considered for our veteran discount.</p>
    ${btn('Request Your Veteran Discount')}
    <p class="vt3-fine">Discount eligibility, applicable services, and terms will be confirmed during your free consultation.</p>
  </div>
</div></section>`;

// 4 · Services: a mosaic, three photographs and four typographic tiles
const photoTile = (cls, f, alt, w, h, t, d, link, href) => `<li class="vt4-t vt4-t--photo ${cls}">${pic(f, alt, w, h)}<div><h3 class="serif">${esc(t)}</h3><p>${esc(d)}</p>${more(link, href)}</div></li>`;
const textTile = (cls, ico, t, d, link, href) => `<li class="vt4-t ${cls}"><span class="vt4-ico" aria-hidden="true">${bi(ico, 36)}</span><h3 class="serif">${esc(t)}</h3><p>${esc(d)}</p>${more(link, href)}</li>`;
const services = `<section class="vt4" id="services"><div class="frame vt4-in">
  <header class="vt4-head"><div>${eb('Personalized support at every stage of life')}<h2 class="serif vt-h2">Professional In-Home Care Designed Around Your Needs</h2></div><p class="vt-lead">Every veteran has a unique story, lifestyle, and set of care needs. Our personalized home care services are designed to support your independence, comfort, and quality of life.</p></header>
  <ul class="vt4-grid">
    ${photoTile('vt4-a', 'night', 'A caregiver handing a cup of tea to an older man in his armchair at night', 1400, 933, '24-Hour Home Care', 'Continuous, around-the-clock assistance from a dedicated team of caregivers working day and night shifts. Ideal for veterans who require ongoing supervision, mobility assistance, or help throughout the day and night.', 'Explore 24-Hour Home Care', '/services/24-hour-home-care')}
    ${photoTile('vt4-b', 'kitchen', 'A woman and her caregiver laughing while they cook together', 1100, 1375, 'Home Care & Companionship', 'Personalized assistance with bathing, dressing, grooming, meal preparation, light housekeeping, errands, transportation, and meaningful companionship.', 'Explore Home Care & Companionship', '/services/home-care-and-companionship')}
    ${textTile('vt4-c', '24-hour', 'Live-In & Overnight Care', 'Flexible overnight and live-in care arrangements for veterans who need additional assistance, reassurance, or support during nighttime hours.', 'Explore Live-In & Overnight Care', '/services/24-hour-home-care')}
    ${textTile('vt4-d', 'memory-care', 'Dementia & Alzheimer’s Care', 'Compassionate support for veterans living with Alzheimer’s disease, dementia, or other forms of cognitive decline. Our caregivers help maintain familiar routines, provide reassurance, and assist with daily activities.', 'Explore Dementia & Alzheimer’s Care', '/services/dementia-and-alzheimers-care')}
    ${textTile('vt4-e', 'post-hospital', 'Post-Hospital & Surgery Care', 'Nonmedical assistance following surgery, hospitalization, or rehabilitation. Our caregivers help veterans transition home and receive additional support throughout their recovery.', 'Explore Post-Hospital Care', '/services/post-hospital-care')}
    ${photoTile('vt4-f', 'respite', 'A woman on her way out smiling back at her husband, who stays with his caregiver', 1400, 933, 'Respite Care for Military Families', 'Temporary caregiving support that allows spouses, adult children, and family caregivers to rest, travel, work, or attend to personal responsibilities while their loved one receives professional care.', 'Explore Respite Care', '/services/respite-care')}
    ${textTile('vt4-g', 'hospice', 'Hospice & Palliative Care Support', 'Compassionate, nonmedical bedside assistance for veterans receiving hospice or palliative care. Our caregivers work alongside healthcare professionals to provide personal care, companionship, and comfort.', 'Explore Hospice Care', '/services/hospice-care')}
  </ul>
</div></section>`;

// 5 · Who we help: photo and a plain ledger
const HELP = ['Age-related mobility limitations', 'Physical disabilities', 'Service-related injuries that affect daily living', 'Alzheimer’s disease and dementia', 'Parkinson’s disease and neurological conditions', 'Recovery following surgery or hospitalization', 'Difficulty with bathing, dressing, and personal care', 'Increased fall risk', 'Loneliness and social isolation', 'Difficulty managing everyday household activities', 'A need for overnight or continuous supervision'];
const who = `<section class="vt5" id="who-we-help"><div class="frame vt5-in">
  <div class="vt5-media">${pic('walk', 'A caregiver walking arm in arm with an older man along a garden path', 1100, 1375)}</div>
  <div class="vt5-copy">
    ${eb('Supporting veterans through life’s changes')}
    <h2 class="serif vt-h2">Helping Veterans Remain Independent at Home</h2>
    <p class="vt-lead">Our nonmedical home care services support veterans who need additional assistance due to aging, illness, disability, injury, or changes in their physical or cognitive abilities.</p>
    <h3 class="vt5-h3">We provide personalized assistance for veterans experiencing:</h3>
    <ul class="vt5-list">${HELP.map(li).join('')}</ul>
    <div class="vt5-end">${p('Our caregivers also provide support to military families and spouses who may be experiencing the physical and emotional demands of caring for a loved one.')}${p('Whether you need assistance for a few hours or continuous care, our Care Manager will help you determine an appropriate care schedule based on your needs and caregiver availability.')}</div>
    ${btn('Discuss Your Care Needs')}
  </div>
</div></section>`;

// 6 · VA benefits and resources
const GUIDANCE = ['Available veterans benefits and resources', 'Eligibility requirements', 'Home care assistance programs', 'Aid and Attendance benefits', 'The VA benefits application process', 'Additional support for veterans and military families'];
const benefits = `<section class="vt6 dk" id="va-benefits"><div class="frame vt6-in">
  <div class="vt6-top">
    <div class="vt6-copy">
      ${eb('Helping you explore your options')}
      <h2 class="serif vt-h2">Understanding Your Veterans Benefits</h2>
      ${p('Many veterans and their families are unaware of the additional benefits and resources that may be available to help with the cost of long-term care.')}
      ${p('Although 24 Hour Caregivers is an independent, privately owned home care agency and does not participate in government-funded VA home care programs, we are committed to helping veterans explore their available options.')}
    </div>
    <div class="vt6-media">${pic('papers', 'Two people going over a folder of papers together at a desk', 1100, 1375)}</div>
  </div>
  <div class="vt6-docs">
    <article class="vt6-doc"><h3 class="serif">VA Aid and Attendance Benefits</h3>${p('Eligible wartime veterans and surviving spouses who qualify for a VA pension and meet additional requirements may receive increased monthly pension benefits through the Aid and Attendance program.')}${p('These benefits may help eligible individuals cover expenses associated with personal care and assistance with activities of daily living.')}</article>
    <article class="vt6-doc"><h3 class="serif">VA Homemaker and Home Health Aide Program</h3>${p('The U.S. Department of Veterans Affairs offers a Homemaker and Home Health Aide program for eligible veterans who need assistance with daily activities while remaining in their homes.')}${p('Eligibility, authorized services, and participating providers are determined by the VA.')}</article>
  </div>
  <div class="vt6-rep">
    <div><h3 class="serif">Need Help Connecting With a VA Representative?</h3>${p('Understanding veterans benefits can sometimes feel overwhelming, especially when you or a loved one needs immediate care.')}${p('If you are unsure which benefits may be available to you, our care team would be happy to help connect you with a VA representative or an appropriate accredited veterans service organization.')}</div>
    <div><p class="vt6-sub">These representatives can provide guidance regarding:</p><ul class="vt-ticks">${GUIDANCE.map(li).join('')}</ul></div>
    <div class="vt6-repend">${p('Our goal is to help you find the appropriate resources, regardless of whether you choose to receive home care through our agency.')}${btn('Speak With Our Care Team', TEL)}</div>
  </div>
  <div class="vt6-res"><h3>Helpful Veterans Resources</h3><ul>
    <li>${out('U.S. Department of Veterans Affairs · VA.gov', 'https://www.va.gov')}</li>
    <li>${out('California Department of Veterans Affairs · CalVet', 'https://www.calvet.ca.gov')}</li>
    <li>${out('VA-accredited representatives and Veterans Service Organizations', 'https://www.va.gov/get-help-from-accredited-representative/')}</li></ul></div>
  <p class="vt-fine">24 Hour Caregivers is not affiliated with, endorsed, funded, or administered by the U.S. Department of Veterans Affairs or any government agency. We do not determine VA eligibility, approve benefits, process VA benefit applications, or directly accept payment through government-funded VA home care programs. Our assistance is limited to helping individuals connect with appropriate representatives and resources.</p>
</div></section>`;

// 7 · Payment options
const LTC = ['Understanding your policy requirements', 'Initiating long-term care insurance claims', 'Understanding elimination periods', 'Planning care around available policy benefits', 'Preparing itemized invoices and caregiver hours', 'Providing care notes and supporting documentation', 'Arranging direct billing through an Assignment of Benefits when permitted by your insurer'];
const payment = `<section class="vt7" id="payment"><div class="frame vt7-in">
  <header class="vt7-head"><div>${eb('Making professional care more accessible')}<h2 class="serif vt-h2">Understanding the Cost of Veterans Home Care</h2></div><div><p class="vt-lead">We believe families should have a clear understanding of their home care costs and available payment options before beginning services.</p>${btn('Discuss Your Care & Payment Options')}</div></header>
  <ol class="vt7-rows">
    <li><h3 class="serif">Private Pay & Our Veteran Discount</h3><div>${p('Qualifying veterans may receive a 15% discount on eligible privately paid home care services through our independent Veterans Home Care Program.')}${p('Our Care Manager will provide a personalized estimate based on your location, care needs, and preferred schedule.')}</div></li>
    <li><h3 class="serif">Long-Term Care Insurance</h3><div>${p('Veterans with qualifying long-term care insurance policies may be eligible for coverage or reimbursement for nonmedical home care services.')}<p class="vt7-sub">Our experienced care team can assist with:</p><ul class="vt-ticks">${LTC.map(li).join('')}</ul><p>Your insurance provider determines eligibility and coverage. <a class="np-link" href="/long-term-care-insurance">Learn how we help with claims</a></p></div></li>
    <li><h3 class="serif">Veterans Financial Benefits</h3><div>${p('Veterans who receive certain monetary benefits may be able to use those funds toward privately paid home care, depending on the requirements of their specific benefit.')}${p('We encourage veterans and their families to speak with a VA representative to understand their options.')}</div></li>
  </ol>
</div></section>`.replace('Private Pay & Our', 'Private Pay &amp; Our');

// 8 · Our caregivers
const CONSIDER = ['Personality and interests', 'Daily routines and lifestyle', 'Language and cultural background', 'Caregiver gender preferences', 'Mobility and physical support requirements', 'Relevant caregiving experience', 'Preferred care schedule', 'Individual comfort and compatibility'];
const STANDARDS = [['license', 'California Home Care Aide registration'], ['background-check', 'Live Scan fingerprint background checks'], ['health-screening', 'Required health and TB screening'], ['insurance', 'Workers’ compensation and liability insurance coverage'], ['training', 'Initial and ongoing professional training through CareAcademy'], ['consultation', 'Dedicated support from our care team']];
const caregivers = `<section class="vt8" id="our-caregivers"><div class="frame vt8-in">
  <div class="vt8-top">
    <div class="vt8-media">${pic('chess', 'An older man and his caregiver laughing over a game of chess at the kitchen table', 1400, 933)}</div>
    <div class="vt8-copy">${eb('More than just a caregiver')}<h2 class="serif vt-h2">Personally Matched. Professionally Screened.</h2>${p('Inviting a caregiver into your home is a deeply personal decision. We believe the foundation of a successful caregiving relationship is trust, compatibility, and mutual respect.')}${p('Our Caregiver Compatibility Matching process considers your individual needs, lifestyle, and preferences to help identify a caregiver who is the right fit for you.')}</div>
  </div>
  <div class="vt8-cols">
    <div class="vt8-match"><h3 class="serif">We Consider More Than Care Needs</h3><ul>${CONSIDER.map(li).join('')}</ul></div>
    <div class="vt8-std"><h3 class="serif">Our Caregiver Standards</h3><p>Every caregiver is a W-2 employee of 24 Hour Caregivers and must meet our professional screening and employment requirements. Our standards include:</p><ul>${STANDARDS.map(([k, t]) => `<li>${bi(k, 28)}<span>${esc(t)}</span></li>`).join('')}</ul></div>
  </div>
  <div class="vt8-end">${p('We can arrange an introductory meet-and-greet before services begin, giving you and your family the opportunity to become familiar with your prospective caregiver.')}${btnSecondary('Learn More About Our Caregivers', '/our-caregivers')}</div>
</div></section>`;

// 9 · Why choose us: a roll of seven reasons
const WHY = [['Family-Owned Since 2008', 'Nearly two decades of experience helping California families navigate their home care needs.'], ['Licensed, Bonded & Insured', 'A licensed California Home Care Organization committed to professional caregiving standards and responsible employment practices.'], ['100% W-2 Caregivers', 'We manage caregiver employment, payroll, taxes, insurance, and scheduling so your family does not have to.'], ['Personalized Caregiver Matching', 'We consider each client’s personality, preferences, lifestyle, and individual care needs when selecting a caregiver.'], ['Flexible Care Arrangements', 'Our care schedules can evolve as your needs change, without a long-term service commitment.'], ['Dedicated Veteran Discount', 'Our independently funded 15% veteran discount is our way of expressing appreciation for those who have served our country.'], ['Ongoing Care Team Support', 'Our care team remains available to assist with scheduling, caregiver compatibility, and changes in your care needs.']];
const why = `<section class="vt9 dk" id="why-us"><div class="frame vt9-in">
  <div class="vt9-l">${eb('Experience you can trust')}<h2 class="serif vt-h2">Family-Owned. Compassion-Driven. Committed to You.</h2>${p('Since 2008, 24 Hour Caregivers has helped thousands of families throughout California receive compassionate, personalized care in the comfort of their own homes.')}${p('As a family-owned and operated agency, we understand the importance of treating every individual with the dignity, respect, and attention they deserve.')}${btnInverse('Discover the 24 Hour Caregivers Difference', '/why-us')}</div>
  <dl class="vt9-roll">${WHY.map(([t, d]) => `<div${/Veteran/.test(t) ? ' class="is-key"' : ''}><dt class="serif">${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>
</div></section>`;

// 10 · How it works: the walk up to the front door, four steps along the ribbon
const STEPS = [['Schedule Your Free Consultation', ['Speak with our Care Manager about your care needs, daily routine, preferred schedule, and available payment options.', 'If you would like assistance connecting with a VA representative, let us know during your consultation.']], ['Receive Your Personalized Care Plan', ['We recommend an appropriate care schedule, discuss caregiver requirements, provide a personalized cost estimate, and confirm eligibility for our veteran discount.']], ['Meet Your Caregiver', ['Our care team identifies qualified caregivers based on your individual needs and preferences. We can arrange an introductory meet-and-greet to help you feel comfortable with your caregiver.']], ['Begin Receiving Care', ['Once your care arrangements are finalized, services can often begin within 24 to 48 hours, depending on caregiver availability and your individual needs.', 'Our care team continues to provide support as your care needs evolve.']]];
const steps = `<section class="vt10" id="how-it-works"><div class="frame vt10-in">
  <div class="vt10-photo">${pic('home', 'A caregiver walking an older man up the path to his front door at dusk', 2000, 1000)}<div class="vt10-head">${eb('Getting started is simple')}<h2 class="serif vt-h2">Four Steps to Personalized Veterans Home Care</h2>${btn('Schedule Your Free Consultation')}</div></div>
  <ol class="vt10-steps">${STEPS.map(([t, d], i) => `<li><p class="vt10-n">Step ${i + 1}</p><h3 class="serif">${esc(t)}</h3>${d.map(p).join('')}</li>`).join('')}</ol>
</div></section>`;

const where = areas({ id: 'areas', eyebrow: 'Local care. Statewide commitment.', h2: 'Proudly Serving Veterans Throughout California', sub: '24 Hour Caregivers provides personalized nonmedical home care throughout our California service areas, including Los Angeles, Ventura County, Orange County, San Diego, Palm Desert and the Coachella Valley, Bakersfield, Fresno, Santa Rosa, and additional surrounding communities.', note: 'Whether you live independently, with your spouse, or with family members, our care team can help you explore available home care services in your area. Contact us to confirm caregiver availability at your address.' })
  .replace(/(<a class="btn btn--inverse"[^>]*><span>)[^<]*/, '$1Find Veterans Home Care Near You');

const a = (...ps) => ps.map(p).join('');
const QS = [
  ['What is the 24 Hour Caregivers Veterans Home Care Program?', a('Our Veterans Home Care Program is an independent initiative established by 24 Hour Caregivers to honor veterans and make professional in-home care more accessible and affordable.', 'Qualifying veterans receive a 15% discount on eligible home care services, personalized caregiver matching, and dedicated support from our care team.')],
  ['Is your Veterans Home Care Program part of the VA?', a('No. Our Veterans Home Care Program is privately established and funded by 24 Hour Caregivers. We are not affiliated with the U.S. Department of Veterans Affairs or any government-funded veterans care program.', 'However, we would be happy to help connect veterans and their families with a VA representative to explore additional benefits and resources.')],
  ['Do you offer discounts for veterans?', a('Yes. As a token of our appreciation for their service, we proudly offer qualifying veterans a 15% discount on eligible home care services.', 'Our care team will explain eligibility, applicable services, and pricing during your free consultation.')],
  ['Is your veteran discount funded by the government?', a('No. Our veteran discount is provided directly by 24 Hour Caregivers as our way of expressing appreciation for the service and sacrifices of our nation’s veterans.', 'It is not a government subsidy or VA-funded benefit.')],
  ['Do I need to qualify for VA benefits to receive your veteran discount?', a('No. Our veteran discount is independent of government-funded VA programs. Qualifying veterans may receive our discount regardless of whether they are eligible for VA benefits.')],
  ['Can you help me find out what VA benefits I qualify for?', a('While we do not determine eligibility or process VA benefit applications, we would be happy to help connect you with a VA representative or an appropriate accredited veterans service organization.', 'These representatives can provide guidance regarding available benefits, eligibility requirements, and the application process.')],
  ['Do you accept VA benefits as direct payment for home care?', a('At this time, we do not participate in government-funded VA home care programs or directly accept payment through these programs.', 'Veterans receiving certain monetary benefits may be able to use those funds toward privately paid home care, depending on the requirements of their specific benefit. We recommend speaking with a VA representative for additional guidance.')],
  ['Do you provide 24-hour home care for veterans?', a('Yes. We provide continuous, around-the-clock nonmedical home care through a dedicated team of caregivers working day and night shifts.', 'We also offer overnight care, live-in care, and customized hourly care schedules.')],
  ['Can veterans use long-term care insurance to pay for home care?', a('Yes. Many long-term care insurance policies provide coverage for eligible nonmedical home care services.', 'Our care team can help you understand policy requirements, initiate claims, and prepare the necessary invoices, caregiver hours, and care notes.', 'Coverage and eligibility are determined by your insurance provider.')],
  ['Can I choose a male or female caregiver?', a('Yes. We consider caregiver gender preferences, personality, language, experience, and individual care needs as part of our Caregiver Compatibility Matching process.', 'Specific preferences are subject to caregiver availability.')],
  ['Do you provide home care for veterans with disabilities?', a('Yes. Our nonmedical home care services support veterans living with physical disabilities, mobility limitations, cognitive impairment, and other conditions that affect their ability to complete daily activities independently.')],
  ['Can you provide respite care for a veteran’s spouse or family caregiver?', a('Yes. Our respite care services provide temporary caregiving assistance so family caregivers can rest, work, travel, or attend to personal responsibilities.', 'Care schedules depend on your loved one’s needs and caregiver availability.')],
  ['Can I arrange home care for a veteran while living out of state?', a('Yes. Our care team can coordinate consultations, caregiver matching, service agreements, and ongoing communication remotely.', 'We can also arrange an introductory meet-and-greet between your loved one and their prospective caregiver.')],
  ['How quickly can veterans home care begin?', a('Care can often begin within 24 to 48 hours of your first call, depending on your location, care needs, and caregiver availability.')],
  ['Are your caregivers registered with the state?', a('Yes. Our caregivers are registered with California’s Home Care Aide Registry, undergo Live Scan fingerprint background checks, and are W-2 employees of our licensed, bonded, and insured home care agency.')],
];

const close = finalCta({ h2: 'You Protected Our Independence. Let Us Help Protect Yours.', sub: 'You deserve to receive care with the same dignity, respect, and dedication that you have demonstrated throughout your service. Whether you need personalized in-home care, want to learn more about our veteran discount, or simply need assistance connecting with a VA representative, our care team is here to help.' })
  .replace('Begin your care journey', 'You’ve given so much. Let us give back.')
  .replace(/<p class="hub11-note">[\s\S]*?<\/p>/, `<div class="vt13-end">${ribbon}<p class="serif">24 Hour Caregivers. Proudly Caring for Those Who Served.</p><p class="hub11-note">Free consultation. No obligation. Personalized care.</p><p class="vt-fine">Our Veterans Home Care Program is an independent initiative offered by 24 Hour Caregivers. It is not affiliated with, endorsed, or funded by the U.S. Department of Veterans Affairs or any government agency. Discount eligibility and terms apply.</p></div>`);

export default {
  route: '/veterans-home-care-program',
  title: 'Veterans Home Care Program | 24 Hour Caregivers',
  desc: 'In-home care for California veterans from a family-owned agency. Qualifying veterans receive a 15% discount on eligible home care services. Free consultation.',
  lead: 'veterans',
  body: () => [hero, commitment, discount, services, who, benefits, payment, caregivers, why, steps, where,
    faq({ h2: 'Veterans Home Care FAQs', sub: 'Answers about the program, the discount, and VA benefits.', qs: QS, cls: 'vt12' }), close].join('\n'),
};
