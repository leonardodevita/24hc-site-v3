// Home Care & Companion Care. Copy: reference/core-website-copy.md (copy/comp.md). Frame: Figma 966:5598.
// The "w" values are the text box widths of the frame, so the line breaks match it.
export default {
  route: '/services/home-care-and-companionship',
  title: 'In-Home Companion Care for Seniors | 24 Hour Caregivers',
  desc: 'Part- or full-time help with meals, housekeeping, personal care, and companionship for California seniors. Background-checked caregivers. Free consultation.',
  crumb: 'Home Care & Companionship',
  hero: {
    h1: 'In-Home Care & Companion Care for Seniors in California', h1w: 642,
    sub: 'Part-time and full-time help with daily living for seniors and adults with disabilities.', subw: 395,
    body: 'A caregiver can help your loved one keep up with meals, errands, personal care, and the routines that make home feel like home. We’ll help you set a schedule, then match you to the best caregiver for your family’s needs.', bodyw: 597,
    form: {
      photo: '12-photo-together.webp', alt: 'A Caregiver and a client sitting together outdoors',
      head: 'Start by telling us more.',
      sub: 'Let us know what your loved one needs help with, and how many hours you have in mind. Our care team will call you within 24 hours.', subw: 319,
    },
  },
  about: {
    eyebrow: 'About home care & companion care',
    h2: 'Companionship & Home Care for Seniors', h2w: 424,
    sub: 'Our caregivers provide nonmedical help with Activities of Daily Living (ADLs), so your loved one can stay safe and independent at home. Caregivers often assist with:', subw: 495,
    big: { photo: '06-photo-companion.webp', title: 'Companionship & Social Activities', tw: 299, text: 'Conversation, games, reading, and outings that help prevent isolation.', w: 282 },
    tiles: [
      { icon: 'hand', title: 'Personal Care', text: 'Bathing, dressing, grooming, and toileting, with respect for your loved one’s privacy.', w: 206 },
      { icon: 'utensils', title: 'Meal Preparation', text: 'Keeps their fridge stocked with fresh, healthy meals that fit dietary needs.', w: 191 },
      { icon: 'car', title: 'Transportation & Errands', text: 'Rides to appointments, the pharmacy, the grocery store, and social outings.', w: 191 },
      { icon: 'pill', title: 'Medication Reminders', text: 'Reminders to take medications on the schedule set by your loved one’s doctor.', w: 240 },
      { icon: 'sparkles', title: 'Light Housekeeping', text: 'Laundry, dishes, and tidying, so the home stays clean and comfortable.', w: 278 },
      { icon: 'access', title: 'Mobility Assistance', text: 'Supports safe movement around the home, transferring, and fall prevention.', w: 289 },
    ],
    cta: { text: 'Request a call from our Care Manager to talk through your options.', w: 271 },
  },
  fit: {
    eyebrow: 'Find the right fit',
    h2: 'Part-Time and Full-Time Senior Home Care',
    sub: 'Most families start with a few hours a week and add time as needs change.',
    cards: [
      {
        photo: 'hero-client.webp', alt: 'A Caregiver visiting a client at home',
        title: 'Part-Time Care', lead: 'A caregiver visits on set days for a few hours at a time.', best: 'Best when your loved one:',
        items: ['Is mostly independent, but needs help with some daily tasks', 'Needs rides to appointments or help with errands', 'Spends long stretches of the day alone'],
      },
      {
        photo: '16-article-copd.webp', alt: 'A Caregiver helping a client at home',
        title: 'Full-Time Care', lead: 'A caregiver works a full day, most days of the week.', best: 'Best when your loved one:',
        items: ['Needs help with getting around the house every day', 'Often forgets to bathe, eat, or take medications', 'Shows early signs of physical disability or cognitive decline'],
      },
    ],
    notes: [
      'If your loved one needs help overnight or at all hours, see <a class="svc06-link" href="/services/24-hour-home-care">24-Hour Home Care</a>.',
      'Still not sure what to choose? Our Care Manager can help you decide. Call <a href="tel:+18666817778">(866) 681-7778</a> for a free consultation.',
    ],
  },
  commit: {
    eyebrow: 'No commitment',
    h2: 'Flexible Home Care With No Long-Term Contract', h2w: 512,
    body: 'Start with the hours you need now. If your loved one’s needs change, add hours, reduce them, or end service with 24 hours’ notice.',
  },
  signs: {
    eyebrow: 'When to consider home care',
    h2: 'Signs Your Loved One May Need Help at Home', h2w: 447,
    sub: 'Small changes in daily habits are often the first sign that living alone has become harder. Families usually call us when they notice:', subw: 599,
    items: ['Spoiled food in the fridge, or skipped meals', 'Unopened mail or missed bills', 'Laundry and dishes piling up', 'Missed doctor appointments or medications', 'Less time with friends or out of the house', 'Trouble driving, or no longer driving at all'],
  },
  process: {
    eyebrow: 'How it works',
    h2: 'Begin Home Care in a Few Easy Steps',
    sub: 'Hiring an in-home caregiver is never an easy choice. We designed our process to be simple, straightforward, and worry-free.',
    note: 'Care can often begin within 24–48 hours of your first call, depending on availability.',
    steps: [
      { title: 'Get in Touch', tag: 'Fast response', w: 412, text: 'Request a call back or complete the Care Request form, and our team will reply within a day. For immediate help, call (866) 681-7778, Monday through Friday, 9am to 5pm.' },
      { title: 'Speak to an Expert', tag: 'Phone or Zoom', w: 435, text: 'Allen, our owner and Care Manager, learns about your loved one’s routine, the help they need, and the hours you have in mind. Most consultations happen by phone, and you can request an in-person meeting. Consultations are always free.' },
      { title: 'Meet Your Caregiver', tag: 'Compatibility matching', w: 412, text: 'We match your loved one with a caregiver who suits their personality and interests, as well as their care needs. You can request a meet-and-greet before care begins.' },
      { title: 'Begin Service', tag: 'Simple agreement', w: 419, text: 'You sign a basic service agreement, and your caregiver starts on the arranged schedule. You will have their cell phone number to coordinate changes and stay in the loop.' },
      { title: 'Care on Your Terms', tag: 'No commitment', w: 397, text: 'There is no long-term contract. To change or stop caregiving services, all we ask is that you give 24 hours’ notice. This is a courtesy for your caregiver’s schedule.' },
    ],
  },
  match: {
    eyebrow: 'CAREGIVER MATCHING',
    h2: 'Companion Caregivers Matched to Your Loved One',
    sub: 'A companion caregiver should be someone your loved one looks forward to seeing. With Caregiver Compatibility Matching, we look beyond location and availability to find a caregiver who shares their language, interests, and pace of life.', subw: 1098,
    tags: ['Companion care', '[specialty]', '[language]'],
    checks: ['Personality fit', 'Language', 'Hobbies & interests'],
  },
  ltc: {
    eyebrow: 'Long-term care insurance',
    h2: 'Using Long-Term Care Insurance for In-Home Care', h2w: 403,
    body: 'Many policies include benefits for nonmedical home care, including help with bathing, dressing, and other daily activities. Our team can help you understand your policy and prepare the documents your insurance provider may request.', bodyw: 438,
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    h2: 'Home Care & Companion Care FAQ', h2w: 258,
    sub: 'Answers to common questions about services, scheduling, and caregivers.', subw: 223,
    questions: [
      'What is the difference between companion care and personal care?',
      'What is the difference between home care and home health care?',
      'How much does in-home care cost?',
      'Can a caregiver drive my loved one to appointments?',
      'What if my loved one does not get along with their caregiver?',
      'Are your caregivers employees or contractors?',
    ],
  },
  blog: {
    eyebrow: 'Resources for families',
    h2: 'Helpful Guides on Senior Home Care and Companionship',
    posts: [
      { img: '16-article-chf.webp', tag: 'Companion care', date: 'Sep 2, 2025', title: 'More Than Just Company: The Profound Benefits of Companionship for Seniors', excerpt: 'How regular company supports a senior’s mood, health, and independence.' },
      { img: '16-article-wandering.webp', tag: 'Home care', date: 'Jun 26, 2026', title: 'Signs Your Parent Should No Longer Live Alone', excerpt: 'Changes at home that suggest your parent needs more support.' },
      { img: '16-article-copd.webp', tag: 'Home care', date: 'Feb 27, 2026', title: 'Home Care vs. Home Health Care: What is the Difference?', excerpt: 'How nonmedical home care differs from skilled home health services.' },
    ],
    related: ['s24', 'dem', 'post', 'resp', 'hosp'],
  },
  areas: {
    eyebrow: 'Service areas',
    h2: 'In-Home Care and Companion Care Across California', h2w: 569,
    body: 'Find home care near you.',
    prefix: 'Home Care',
  },
  final: { eyebrow: 'Begin your care journey', h2: 'Find the Right Caregiver for Your Family', h2w: 579 },
};
