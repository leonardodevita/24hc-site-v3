// Post-Hospital Care. Copy: reference/core-website-copy.md (copy/post.md plus the shared blocks of copy/shared.md).
// Layout: v3/pages/_service/template.mjs. Photos and tile icons are reused from assets/v3 (there is no Figma frame for this page).
export default {
  route: '/services/post-hospital-care',
  title: 'Post-Hospital Care at Home | 24 Hour Caregivers',
  desc: 'Nonmedical help at home after a hospital stay, surgery, or fall: mobility support, personal care, meals, and rides to follow-up visits. Free consultation.',
  crumb: 'Post-Hospital Care',
  hero: {
    h1: 'Post-Hospital Care at Home in California',
    sub: 'Nonmedical recovery support for seniors and adults coming home from the hospital.',
    body: 'The first weeks home after a hospital stay are often the hardest part of recovery. A caregiver can help your loved one move around safely, keep up with meals and hygiene, and get to their follow-up appointments. For an upcoming discharge, same-day or next-day caregiver placement may be available.',
    form: {
      photo: '16-article-copd.webp',
      alt: 'A Caregiver helping a client recover at home',
      head: 'Planning for a Hospital Discharge?',
      sub: 'Tell us about your loved one’s discharge date and care needs. Our care team will call you within 24 hours. If your loved one is coming home today or tomorrow, call (866) 681-7778.',
      subHtml: 'Tell us about your loved one’s discharge date and care needs. Our care team will call you within 24 hours. If your loved one is coming home today or tomorrow, call <a href="tel:+18666817778">(866) 681-7778</a>.'
    }
  },
  about: {
    eyebrow: 'About post-hospital care',
    h2: 'In-Home Care After a Hospital Stay',
    sub: 'After a hospital stay, surgery, or a fall, everyday tasks can become an overwhelming challenge. Our caregivers provide nonmedical, hands-on help so your loved one can recover in the comfort of home. Caregivers often assist with:',
    big: {
      photo: 'hero-client.webp',
      title: 'Mobility & Fall Prevention',
      text: 'Steady support getting in and out of bed, the shower, and the car.'
    },
    tiles: [
      {
        icon: 'hand',
        title: 'Personal Care',
        text: 'Help with safe bathing, dressing, grooming, and toileting.'
      },
      {
        icon: 'pill',
        title: 'Medication Reminders',
        text: 'Reminders to take medications on the schedule provided by their doctor.'
      },
      {
        icon: 'utensils',
        title: 'Meal Preparation',
        text: 'Grocery pickup and meal prep that supports nutritional needs.'
      },
      {
        icon: 'car',
        title: 'Transportation',
        text: 'Rides to doctor appointments, physical therapy, and the pharmacy.'
      },
      {
        icon: 'sparkles',
        title: 'Light Housekeeping',
        text: 'Laundry, dishes, and tidying, with walkways kept clear to prevent falls.'
      },
      {
        icon: 'consultation',
        title: 'Family Updates',
        text: 'Regular updates on your loved one’s progress and any changes you should know about.'
      }
    ],
    cta: {
      text: 'Request a call from our Care Manager to talk through your loved one’s discharge plan.'
    }
  },
  fit: {
    eyebrow: 'Find the right fit',
    h2: 'Post-Hospital Care for Every Stage of Recovery',
    sub: 'Many families start with more hours in the first few weeks home, then reduce them as their loved one’s recovery progresses.',
    cards: [
      {
        photo: '12-photo-reading.webp',
        alt: 'A Caregiver with a client at home',
        title: 'Part-Time or Full-Time Care',
        lead: 'A caregiver works set hours during the day.',
        best: 'Best when your loved one:',
        items: [
          'Can walk with a cane or walker, but not safely alone',
          'Needs help with bathing, dressing, and meals',
          'Has family nearby who can cover evenings'
        ]
      },
      {
        photo: 'hero-embrace.webp',
        alt: 'A Caregiver with a client at home',
        title: '24-Hour or Live-In Care',
        lead: 'A caregiver is in the home day and night.',
        best: 'Best when your loved one:',
        items: [
          'Needs help getting to the bathroom at night',
          'Has a high fall risk or unpredictable condition',
          'Lives alone, with no family nearby'
        ]
      }
    ],
    notes: [
      'Our nonmedical care can also work alongside any home health visits your loved one’s doctor orders.',
      'Still not sure what to choose? Our Care Manager can help you decide. Call <a href="tel:+18666817778">(866) 681-7778</a> for a free consultation.'
    ]
  },
  commit: {
    eyebrow: 'No commitment',
    h2: 'Home Care Built for Recovery',
    body: 'There is no long-term contract. As your loved one regains strength, you can reduce hours, or end service with 24 hours’ notice when they no longer need their caregiver.'
  },
  signs: {
    eyebrow: 'When to plan for post-hospital care',
    h2: 'Signs Your Loved One May Need a caregiver After the Hospital',
    sub: 'Hospital discharge plans usually cover medical care. Plan for help with daily life at home if your loved one:',
    items: [
      'Will use a walker, wheelchair, or cane for the first time',
      'Has been told not to drive, lift, or climb stairs',
      'Has new medications with unknown side effects',
      'Lives alone, or with a spouse who cannot help them move',
      'Was admitted to the hospital after a fall',
      'Has several follow-up or therapy appointments scheduled'
    ]
  },
  process: {
    eyebrow: 'Getting started',
    h2: 'How to Hire a Caregiver for Post-Hospital Care',
    sub: 'A hospital discharge can happen quickly, and families often have little time to plan. Our process is designed to keep up, so your loved one has support from the first day home.',
    note: 'Care can often begin within 24–48 hours, depending on availability. For hospital discharges, same-day or next-day placement may be available.',
    steps: [
      {
        title: 'Get in Touch',
        tag: 'Fast response',
        text: 'Request a call back or complete the Care Request form, and our team will reply within a day. If your loved one is being discharged soon, call (866) 681-7778, Monday through Friday, 9am to 5pm.'
      },
      {
        title: 'Speak to an Expert',
        tag: 'Phone or Zoom',
        text: 'Allen, our owner and Care Manager, reviews your loved one’s discharge plan with you, including mobility needs, fall risk, and new medications. Most consultations happen by phone. Consultations are always free.'
      },
      {
        title: 'Meet Your Caregiver',
        tag: 'Compatibility matching',
        text: 'We match your loved one with a caregiver experienced in mobility support and recovery. When time allows, you can request a meet-and-greet first. For urgent discharges, care can begin without one.'
      },
      {
        title: 'Begin Service',
        tag: 'Simple agreement',
        text: 'You sign a basic service agreement, and your caregiver starts on the arranged schedule. You will have their cell phone number to coordinate changes.'
      },
      {
        title: 'Care on Your Terms',
        tag: 'No commitment',
        text: 'There is no long-term contract. Reduce hours as recovery progresses, or stop care with 24 hours’ notice. This is a courtesy for your caregiver’s schedule.'
      }
    ]
  },
  match: {
    eyebrow: 'CAREGIVER MATCHING',
    h2: 'Nonmedical Caregivers Matched to Your Loved One',
    sub: 'After a hospital stay, a caregiver can help with transfers and mobility, and makes the transition home safer. With Caregiver Compatibility Matching, we look beyond location and availability to find the best fit for your loved one’s recovery.',
    tags: [
      'Post-hospital care',
      'Mobility assistance',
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
    h2: 'Does Long-Term Care Insurance Cover Care After a Hospital Stay?',
    body: 'Many long term care policies include benefits for nonmedical home care. Our team can help you understand your policy and prepare the documents your insurance provider may request.'
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    h2: 'Post-Hospital Care FAQ',
    sub: 'Answers to common questions about recovery care, scheduling, and caregivers.',
    questions: [
      'How quickly can a caregiver start after a hospital discharge?',
      'Do your caregivers provide medical care?',
      'How is home care different from home health care?',
      'How long will my loved one need care?',
      'Can a caregiver drive my loved one to follow-up appointments?',
      'How much does post-hospital care cost?',
      'Are your caregivers employees or contractors?'
    ]
  },
  blog: {
    eyebrow: 'Resources for families',
    h2: 'Helpful Guides on Recovering at Home',
    posts: [
      {
        img: '16-article-chf.webp',
        tag: 'Post-hospital care',
        date: 'Aug 4, 2026',
        title: 'Hospital Discharge Checklist: Things Every Family Should Do',
        excerpt: 'Steps to take before and after your loved one leaves the hospital.'
      },
      {
        img: '16-article-wandering.webp',
        tag: 'Post-hospital care',
        date: 'Jul 20, 2026',
        title: 'How Long Should Seniors Receive Home Care After Surgery?',
        excerpt: 'How long recovery support usually lasts, and what affects the timeline.'
      },
      {
        img: '16-article-copd.webp',
        tag: 'Post-hospital care',
        date: 'Mar 3, 2026',
        title: 'Post Hospital Home Care Benefits for California Families',
        excerpt: 'How help at home can support recovery after a hospital stay.'
      }
    ],
    related: [
      's24',
      'comp',
      'dem',
      'resp',
      'hosp'
    ]
  },
  areas: {
    eyebrow: 'Service areas',
    h2: 'Post-Hospital Care at Home Across California',
    body: 'Find post-hospital care near you.',
    prefix: 'Post-Hospital Care'
  },
  final: {
    eyebrow: 'Begin your care journey',
    h2: 'Support From the First Day Home'
  }
};
