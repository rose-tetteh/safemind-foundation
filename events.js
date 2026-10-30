/* ============================================================
   SafeMind Foundation — Events
   Add one entry per event. The page sorts them itself: anything
   dated today or later shows as Upcoming, everything else as Past.

   Fields
     title      Event name
     date       'YYYY-MM-DD' (used for sorting and the upcoming/past split)
     dateLabel  Optional text shown instead of the date, e.g. 'October 2026'
     time       Optional 'HH:MM' (24h, Ghana time); enables "Add to calendar"
     type       Short tag, e.g. 'Webinar', 'SafeMind Stories', 'Outreach'
     place      Where it happens, e.g. 'Online · Google Meet'
     people     Speakers / hosts line
     summary    One or two sentences
     images     [{ src, alt, label }] — first one is the cover; flyers and
                session excerpts open in the viewer. Put the event details
                in alt, because flyer text is part of the image.
     link       Registration or joining link (upcoming events). Leave ''
                until it is announced. Prefer a registration form over a
                raw meeting link, so the link isn't public.
     post       Link to the LinkedIn post or recap
   ============================================================ */

window.SAFEMIND_EVENTS = [
  {
    title: 'Becoming Her: Fear, Doubt & Courage Behind the Journey',
    date: '2026-11-15',
    time: '',
    type: 'SafeMind Stories',
    place: 'Online · Google Meet',
    people: 'Ms. Veronica Akua Amoafoah Sasu, Founder of Maison VASA Consults, in conversation with Mr. Stephen Nana Amponsah',
    summary: 'Behind the smiles and achievements there can be fear, self-doubt and battles nobody sees. Veronica shares the doubts, the difficult moments and the courage it took to keep going.',
    images: [
      {
        src: 'assets/events/2026-11-15-becoming-her.jpg',
        alt: 'Flyer: Becoming Her — Fear, doubt and courage behind the journey. A SafeMind Story with Ms. Veronica Akua Amoafoah Sasu, Founder of Maison VASA Consults. 15 November 2026 on Google Meet.',
        label: 'Flyer',
      },
    ],
    link: '',
    post: 'https://www.linkedin.com/feed/update/urn:li:activity:7518250762855124994/',
  },
  {
    title: 'World Mental Health Day Summit 2026',
    date: '2026-10-10',
    dateLabel: 'October 2026',
    type: 'Summit',
    place: 'Margaret McCready Resource Center, University of Ghana',
    people: 'Represented by Janet Gyamfi, Desmond Akuayi and Stephen Nana Kwaku Amponsah',
    summary: 'SafeMind joined as an official NGO collaborator at the summit organised by TellMonifa, themed "Let\'s Talk About It: Because Sometimes, We Just Need Someone to Listen."',
    images: [
      {
        src: 'assets/events/2026-10-wmhd-summit.jpg',
        alt: 'A SafeMind team member in a SafeMind T-shirt seated at the World Mental Health Day Summit 2026',
        label: 'Photo',
      },
    ],
    link: '',
    post: 'https://www.linkedin.com/feed/update/urn:li:activity:7516425021670486016/',
  },
  {
    title: 'Addiction, Coping, and the Path to Recovery',
    date: '2026-08-15',
    time: '18:30',
    type: 'Quarterly Webinar',
    place: 'Online · Google Meet',
    people: 'Speaker: Dr. Felix Conduah · Host: Ms. Janet Gyamfi',
    summary: 'A conversation on understanding addiction, healthy ways of coping, and what the road to recovery can look like.',
    images: [
      {
        src: 'assets/events/2026-08-15-addiction-coping-recovery.jpg',
        alt: 'Flyer: Addiction, Coping, and the Path to Recovery. Speaker Dr. Felix Conduah, host Ms. Janet Gyamfi. 15 August 2026, 6:30pm on Google Meet.',
        label: 'Flyer',
      },
    ],
    link: '',
    post: 'https://www.linkedin.com/feed/update/urn:li:activity:7493683206362206208/',
  },
  {
    title: 'Building the Village — with Aya Minds Collective',
    date: '2026-07-18',
    type: 'Community dialogue',
    place: 'CDD Ghana',
    people: 'Represented by Desmond Akuayi',
    summary: 'At the launch of Aya Minds Collective\'s "Building the Village", advocates discussed policy gaps and community-driven care models for inclusive youth mental health in Ghana.',
    images: [
      {
        src: 'assets/events/2026-07-18-building-the-village.jpg',
        alt: 'A SafeMind representative in a purple SafeMind T-shirt listening during the Building the Village discussion',
        label: 'Photo',
      },
    ],
    link: '',
    post: 'https://www.linkedin.com/company/safemind-foundation/posts/',
  },
  {
    title: 'School Outreach — Integrity and Intelligence Science School',
    date: '2026-07-04',
    type: 'Outreach',
    place: 'Ejisu Municipal',
    people: '',
    summary: 'A mental health conversation with students. One student wrote afterwards that the session made them happy and gave them hope on a day they had been feeling low.',
    images: [
      {
        src: 'assets/images/outreach-ejisu-team.jpg',
        alt: 'Two SafeMind team members in SafeMind T-shirts during the school outreach in Ejisu',
        label: 'Photo',
      },
    ],
    link: '',
    post: 'https://www.linkedin.com/feed/update/urn:li:activity:7500540378597457920/',
  },
  {
    title: 'From Survival to Healing: Understanding Trauma',
    date: '2026-06-27',
    time: '18:30',
    type: 'Quarterly Webinar',
    place: 'Online · Google Meet',
    people: 'Speaker: Evans Kwasi Ankomah Jnr · Host: Janet Gyamfi',
    summary: 'Held on PTSD Awareness Day. Trauma isn\'t only extreme crises: daily stressors, toxic spaces and unsupportive surroundings can be just as impactful.',
    images: [
      {
        src: 'assets/events/2026-06-27-understanding-trauma.jpg',
        alt: 'Flyer: From Survival to Healing — Understanding Trauma. Speaker Evans Kwasi Ankomah Jnr, Counsellor-in-Training; host Janet Gyamfi. Saturday 27 June 2026, 6:30pm.',
        label: 'Flyer',
      },
      {
        src: 'assets/events/2026-06-27-understanding-trauma-excerpt.jpg',
        alt: 'Session excerpt from The Trauma Webinar, quoting Evans Kwasi Ankomah Junior: You do not need to go to war to be traumatised. Our environment can cause such a response.',
        label: 'Excerpt',
      },
    ],
    link: '',
    post: 'https://www.linkedin.com/feed/update/urn:li:activity:7488874892424171520/',
  },
];
