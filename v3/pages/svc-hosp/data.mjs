// Hospice Care. Copy: reference/core-website-copy.md (copy/hosp.md plus the shared blocks of copy/shared.md).
// Layout: v3/pages/_service/template.mjs. Photos and tile icons are reused from assets/v3 (there is no Figma frame for this page).
export default {
  route: '/services/hospice-care',
  title: 'In-Home Hospice Care Support | 24 Hour Caregivers',
  desc: 'Nonmedical bedside care alongside your loved one’s hospice team, with help bathing, repositioning, meals, and companionship at home. Free consultation.',
  crumb: 'Hospice Care',
  hero: {
    h1: 'In-Home Hospice Care Support in California',
    sub: 'Nonmedical comfort care that works alongside your loved one’s hospice team.',
    body: 'When a loved one is in hospice care, every day at home matters. A caregiver can provide comfort, companionship, and help with daily needs between hospice visits, so your family can spend more time together.',
    form: {
      photo: '06-photo-hospice.webp',
      alt: 'A Caregiver comforting a client at home',
      head: 'Supporting a Loved One in Hospice?',
      sub: 'Tell us about your loved one’s needs and the hospice care plan. Our care team will call you within 24 hours.'
    }
  },
  about: {
    eyebrow: 'About hospice care support',
    h2: 'Hospice Caregivers for Comfort at Home',
    sub: 'Your hospice or palliative care provider manages medical care and visits on a set schedule. Between those visits, a caregiver can stay with your loved one to help with personal care and comfort. Caregivers often assist with:',
    big: {
      photo: '16-article-chf.webp',
      title: 'Comfort & Companionship',
      text: 'A calm presence and warm conversation can help prevent loneliness.'
    },
    tiles: [
      {
        icon: 'hand',
        title: 'Personal Care',
        text: 'Support with bathing, grooming, dressing, and restroom needs.'
      },
      {
        icon: 'access',
        title: 'Repositioning & Mobility',
        text: 'Help changing positions, transferring, and moving safely around the house.'
      },
      {
        icon: 'utensils',
        title: 'Meals & Hydration',
        text: 'Preparation of healthy, comforting meals that support their nutritional needs.'
      },
      {
        icon: 'pill',
        title: 'Medication Reminders',
        text: 'Reminders to take medications as prescribed by their medical hospice team.'
      },
      {
        icon: 'sparkles',
        title: 'Light Housekeeping',
        text: 'Laundry, dishes, and tidying, so the family can spend more quality time together.'
      },
      {
        icon: 'consultation',
        title: 'Family Communication',
        text: 'Updates for the family, including changes to share with the hospice team.'
      }
    ],
    cta: {
      text: 'Request a call from our Care Manager to talk through your family’s situation.'
    }
  },
  fit: {
    eyebrow: 'Find the right fit',
    h2: 'Hospice Support Schedules, Part-Time to 24-Hour',
    sub: 'Needs can change quickly in hospice care. Your schedule can change with them.',
    cards: [
      {
        photo: 'hero-client.webp',
        alt: 'A Caregiver with a client at home',
        title: 'Part-Time or Full-Time Care',
        lead: 'A caregiver works set hours during the day.',
        best: 'Best when your loved one:',
        items: [
          'Needs help with personal care a few times a day',
          'Would benefit from company while family works or rests',
          'Has family who can be present overnight'
        ]
      },
      {
        photo: 'hero-embrace.webp',
        alt: 'A Caregiver with a client at home',
        title: '24-Hour Care',
        lead: 'Caregivers work in shifts, so someone is always awake.',
        best: 'Best when your loved one:',
        items: [
          'Should not be left alone at any time',
          'Needs repositioning or help during the night',
          'Has a condition that can change within minutes'
        ]
      }
    ],
    notes: [
      'Still not sure what to choose? Our Care Manager can help you decide. Call <a href="tel:+18666817778">(866) 681-7778</a> for a free consultation.'
    ]
  },
  commit: {
    eyebrow: 'No commitment',
    h2: 'Add or Reduce Hours as Needs Change',
    body: 'There is no long-term contract. Add hours, adjust the schedule, or end service with 24 hours’ notice.'
  },
  signs: {
    eyebrow: 'When to consider hospice support',
    h2: 'Signs Your Family May Need Help During Hospice Care',
    sub: 'Hospice teams visit on a brief schedule, and families often provide the rest of the care. Consider bringing in a caregiver when:',
    items: [
      'Your loved one should not be left alone between hospice visits',
      'Family members are missing sleep to provide care overnight',
      'Your loved one needs help to reposition or use the bathroom',
      'Family caregivers live far away or work during the day',
      'You want more time together, and less time on daily tasks',
      'Your hospice team has suggested extra help at home'
    ]
  },
  process: {
    eyebrow: 'Getting started',
    h2: 'How to Arrange Hospice Support Care at Home',
    sub: 'Families often reach out during an already difficult time. Our process is designed for simplicity.',
    note: 'Care can often begin within 24–48 hours, depending on availability. For urgent needs, call (866) 681-7778.',
    steps: [
      {
        title: 'Get in Touch',
        tag: 'Fast response',
        text: 'Request a call back or complete the Care Request form, and our team will reply within 24 hours. For immediate help, call (866) 681-7778, Monday through Friday, 9am to 5pm.'
      },
      {
        title: 'Speak to an Expert',
        tag: 'Phone or Zoom',
        text: 'Allen, our owner and Care Manager, reviews your loved one’s needs, the hospice care plan, and your family’s schedule. Most consultations happen by phone, and you can request an in-person meeting. Consultations are always free.'
      },
      {
        title: 'Meet Your Caregiver',
        tag: 'Compatibility matching',
        text: 'We match your loved one with a caregiver experienced in supporting clients in hospice care. You can request a meet-and-greet before care begins.'
      },
      {
        title: 'Begin Service',
        tag: 'Simple agreement',
        text: 'You sign a basic service agreement, and your caregiver starts on the arranged schedule. You will have their cell phone number to coordinate changes.'
      },
      {
        title: 'Care on Your Terms',
        tag: 'No commitment',
        text: 'There is no long-term contract. To change or stop care, give us 24 hours’ notice. This is a courtesy for your caregiver’s schedule.'
      }
    ]
  },
  match: {
    eyebrow: 'CAREGIVER MATCHING',
    h2: 'Hospice Caregivers Matched to Your Family',
    sub: 'Near the end of life, trust and comfort matter most. With Caregiver Compatibility Matching, we look beyond location and availability to find a caregiver with hospice experience who respects your family’s needs and wishes.',
    tags: [
      'Hospice support',
      'Personal care',
      '[language]'
    ],
    checks: [
      'Personality fit',
      'Language',
      'Hospice experience'
    ]
  },
  ltc: {
    eyebrow: 'Long-term care insurance',
    h2: 'Long-Term Care Insurance and Hospice Support at Home',
    body: 'Many long-term care policies include benefits for nonmedical home care, which can help cover a caregiver between hospice visits. Our team can help you understand your policy and prepare the documents your insurance provider may request.'
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    h2: 'Hospice Care Support FAQ',
    sub: 'Answers to common questions about hospice support, scheduling, and caregivers.',
    questions: [
      'Do you provide hospice care?',
      'What is the difference between hospice and palliative care?',
      'Does hospice cover 24-hour care at home?',
      'Can a caregiver stay overnight?',
      'How quickly can care begin?',
      'How much does in-home hospice support cost?',
      'Are your caregivers employees or contractors?'
    ]
  },
  blog: {
    eyebrow: 'Resources for families',
    h2: 'Helpful Guides on Hospice and Palliative Care',
    posts: [
      {
        img: '16-article-chf.webp',
        tag: 'Hospice care',
        date: 'Jul 30, 2025',
        title: 'Palliative Care vs. Hospice Care: Understanding Your Options for Comfort',
        excerpt: 'How palliative care and hospice care differ, and when each one applies.'
      },
      {
        img: '16-article-wandering.webp',
        tag: 'Hospice care',
        date: 'Jan 15, 2026',
        title: 'Does Hospice Cover 24 Hour In-Home Care in California?',
        excerpt: 'What hospice benefits include, and how families fill gaps in care at home.'
      },
      {
        img: '16-article-copd.webp',
        tag: 'Hospice care',
        date: 'Feb 28, 2025',
        title: 'Hospice Care: A Compassionate Choice for End-of-Life Support',
        excerpt: 'What hospice care offers people near the end of life, and their families.'
      }
    ],
    related: [
      's24',
      'comp',
      'dem',
      'post',
      'resp'
    ]
  },
  areas: {
    eyebrow: 'Service areas',
    h2: 'In-Home Hospice Support Across California',
    body: 'Find hospice support near you.',
    prefix: 'Hospice Support'
  },
  final: {
    eyebrow: 'Begin your care journey',
    h2: 'End of Life Comfort and Support for Your Family'
  }
};
