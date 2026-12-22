// 24-Hour Home Care. Copy: reference/core-website-copy.md (copy/s24.md plus the shared blocks of copy/shared.md).
// Layout: v3/pages/_service/template.mjs. Photos and tile icons are reused from assets/v3 (there is no Figma frame for this page).
export default {
  route: '/services/24-hour-home-care',
  title: '24-Hour & Live-In Home Care | 24 Hour Caregivers',
  desc: 'Compassionate 24-hour, live-in, and overnight care at home from professional caregivers in California. No commitment. Request a free consultation.',
  crumb: '24-Hour Home Care',
  hero: {
    h1: '24-Hour Home Care in California',
    sub: 'Around-the-clock, live-in, and overnight care for seniors and adults with disabilities.',
    body: 'A caregiver can be with your loved one at any hour. We’ll help you choose the right type of care, then match you to the best caregiver for your family’s needs.',
    form: {
      photo: '06-photo-24-hour.jpg',
      alt: 'A Caregiver with a client at home',
      head: 'Need 24-Hour or Overnight Care?',
      sub: 'Tell us about your loved one’s needs and the schedule you have in mind. Our care team will call you within 24 hours.'
    }
  },
  about: {
    eyebrow: 'About 24-hour home care',
    h2: 'Flexible Options for Live-In Senior Care',
    sub: 'Our caregivers provide nonmedical help with daily life, so your loved one can stay safe at home. Caregivers often assist with:',
    big: {
      photo: 'hero-embrace.webp',
      title: 'Around-the-Clock Supervision',
      text: 'Caregivers work in rotating shifts, so someone is awake and alert at every hour.'
    },
    tiles: [
      {
        icon: 'overnight',
        title: 'Overnight Help',
        text: 'Help with bathroom visits, repositioning, and restless nights.'
      },
      {
        icon: 'hand',
        title: 'Personal Care',
        text: 'Bathing, dressing, grooming, and toileting, with respect for your loved one’s privacy.'
      },
      {
        icon: 'access',
        title: 'Mobility & Transfers',
        text: 'Help getting in and out of bed, chairs, and the shower, and moving safely around the home.'
      },
      {
        icon: 'utensils',
        title: 'Meals & Medication Reminders',
        text: 'Meals that fit dietary needs, and reminders to take medications as prescribed.'
      },
      {
        icon: 'sparkles',
        title: 'Light Housekeeping',
        text: 'Laundry, dishes, and fresh linens, so the home stays clean and comfortable.'
      },
      {
        icon: 'companionship',
        title: 'Companionship',
        text: 'Prevent isolation with conversation and familiar activities throughout the day.'
      }
    ],
    cta: {
      text: 'Request a call from our Care Manager to talk through your options.'
    }
  },
  fit: {
    eyebrow: 'Find the right fit',
    h2: '24-Hour, Live-In, or Overnight Care?',
    sub: 'All three care schedules keep a caregiver nearby when your loved one needs them most.',
    cards: [
      {
        photo: '16-article-chf.webp',
        alt: 'A Caregiver with a client at home',
        title: '24-Hour Care',
        lead: 'A small team of caregivers works in shifts, so someone is always awake.',
        best: 'Best when your loved one:',
        items: [
          'Needs help at any hour, including overnight',
          'Has a high fall risk or a condition that changes quickly',
          'Cannot move around or use the bathroom without help'
        ]
      },
      {
        photo: 'hero-laugh.webp',
        alt: 'A Caregiver with a client at home',
        title: 'Live-In Care',
        lead: 'One caregiver stays in the home for several days at a time, with a private room and scheduled rest.',
        best: 'Best when your loved one:',
        items: [
          'Needs help from morning to evening',
          'Usually sleeps through the night',
          'Has a spare room for the caregiver'
        ]
      },
      {
        photo: '12-photo-together.webp',
        alt: 'A Caregiver with a client at home',
        title: 'Overnight Care',
        lead: 'A caregiver covers the late night and early morning hours.',
        best: 'Best when your loved one:',
        items: [
          'Has family or a caregiver who can help during the day',
          'Needs help with bathroom visits or repositioning at night',
          'Becomes restless or confused after dark'
        ]
      }
    ],
    notes: [
      'Still not sure what to choose? Our Care Manager can help you decide. Call <a href="tel:+18666817778">(866) 681-7778</a> for a free consultation.'
    ]
  },
  commit: {
    eyebrow: 'No commitment',
    h2: 'Change or Stop Care Anytime',
    body: 'There is no long-term contract. If your loved one’s needs change, adjust the schedule or end service with a 24-hour notice.'
  },
  signs: {
    eyebrow: 'When to consider 24-hour care',
    h2: 'Signs Your Loved One May Need 24-Hour Care',
    sub: 'Needs often grow slowly, and part-time help can stop being enough. Families usually call us when they notice one or more of these signs.',
    items: [
      'Needs help getting to the bathroom at night',
      'Has fallen, or nearly fallen, in recent months',
      'Wanders or becomes confused after dark',
      'Needs help with most daily activities',
      'Is coming home from a hospital or rehab stay',
      'Lives with a family caregiver who can no longer cover nights'
    ]
  },
  process: {
    eyebrow: 'Getting started',
    h2: 'How to Arrange 24-Hour Home Care',
    sub: 'Hiring an in-home caregiver is never an easy choice. Our process is designed to make it simple.',
    note: 'Care can often begin within 24–48 hours of your first call, depending on availability.',
    steps: [
      {
        title: 'Get in Touch',
        tag: 'Fast response',
        text: 'Request a call back or complete the Care Request form, and our team will reply within a day. For immediate help, call (866) 681-7778, Monday through Friday, 9am to 5pm.'
      },
      {
        title: 'Speak to an Expert',
        tag: 'Phone or Zoom',
        text: 'Allen, our owner and Care Manager, reviews your loved one’s needs and schedule with you. Most consultations happen by phone, and you can request an in-person meeting. Consultations are always free.'
      },
      {
        title: 'Meet Your Caregivers',
        tag: 'Compatibility matching',
        text: 'For 24-hour care, we match a small team of caregivers who provide care in shifts. You can request a meet-and-greet before care begins.'
      },
      {
        title: 'Begin Service',
        tag: 'Simple agreement',
        text: 'You sign a basic service agreement, and your caregivers start on the arranged schedule. You will have their cell phone numbers to coordinate changes.'
      },
      {
        title: 'Care on Your Terms',
        tag: 'No commitment',
        text: 'There is no long-term contract. To change or stop care, simply give us one day’s notice. This is a courtesy for your caregivers’ schedule.'
      }
    ]
  },
  match: {
    eyebrow: 'CAREGIVER MATCHING',
    h2: 'Caregivers Matched to Your Loved One',
    sub: 'Your loved one may spend many hours a day with their caregivers. With Caregiver Compatibility Matching, we look beyond location and availability to find people who suit their needs and personality.',
    tags: [
      '24-hour care',
      '[specialty]',
      '[language]'
    ],
    checks: [
      'Personality fit',
      'Language',
      'Mobility experience'
    ]
  },
  ltc: {
    eyebrow: 'Long-term care insurance',
    h2: 'Does Long-Term Care Insurance Cover 24-Hour Home Care?',
    body: 'Many policies include benefits for nonmedical home care, including around-the-clock care. Our team can help you understand your policy and prepare the documents your insurance provider may request.'
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    h2: '24-Hour Home Care FAQ',
    sub: 'Answers to common questions about cost, scheduling, and caregivers.',
    questions: [
      'What is the difference between 24-hour care and live-in care?',
      'How much does 24-hour home care cost?',
      'How many caregivers does 24-hour care need?',
      'Can caregivers help with bathroom visits and mobility at night?',
      'How quickly can 24-hour care begin?',
      'How do the deposit and cancellation work?',
      'Are your caregivers employees or contractors?'
    ]
  },
  blog: {
    eyebrow: 'Resources for families',
    h2: 'Helpful Guides on 24-Hour and Live-In Care',
    posts: [
      {
        img: '16-article-chf.webp',
        tag: 'Live-in care',
        date: 'Jun 3, 2026',
        title: 'Live-In Care vs. 24-Hour Care: Understanding the Difference',
        excerpt: 'How the two arrangements differ in staffing, sleep, and supervision.'
      },
      {
        img: '16-article-wandering.webp',
        tag: '24-hour care',
        date: 'Jul 27, 2026',
        title: 'Is Live-In Care Still Enough? Signs Your Loved One Needs 24-Hour Support',
        excerpt: 'Signs that a live-in arrangement no longer covers your loved one’s needs.'
      },
      {
        img: '16-article-copd.webp',
        tag: '24-hour care',
        date: 'Aug 17, 2026',
        title: 'Does Long-Term Care Insurance Cover 24-Hour Care?',
        excerpt: 'What to look for in your policy before arranging around-the-clock care.'
      }
    ],
    related: [
      'comp',
      'dem',
      'post',
      'resp',
      'hosp'
    ]
  },
  areas: {
    eyebrow: 'Service areas',
    h2: '24-Hour Home Care Across California',
    body: 'Find 24-hour home care near you.',
    prefix: '24-Hour Home Care'
  },
  final: {
    eyebrow: 'Begin your care journey',
    h2: 'Dependable Home Care, Day and Night'
  }
};
