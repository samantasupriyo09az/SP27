// All website content lives here. Edit this file to update the site —
// no need to touch the page components.

export const event = {
  year: 2027,
  yearBn: '২০২৭',
  // Puja day (local time, IST). Used by the countdown.
  start: '2027-02-11T07:00:00+05:30',
  dates: '11–12 February 2027',
  datesShort: '11–12 Feb 2027',
  venue: 'Lake Side Community Hall',
  venueFull: 'Lake Side Community Hall, IIT Bombay, Powai',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lake+Side+Community+Hall+IIT+Bombay+Powai',
};

export const contact = {
  email: 'saraswatipujaiitb2027@gmail.com',
  magazineEmail: 'swarolipi.iitb@gmail.com',
  instagram: { handle: '@saraswatipuja_iitbombay', url: 'https://www.instagram.com/saraswatipuja_iitbombay' },
  facebook: { handle: 'Saraswati.Puja.iitb', url: 'https://www.facebook.com/Saraswati.Puja.iitb' },
  upi: '5548425083768@cnrb',
};

export const mantra = {
  pranam: 'ॐ सरस्वति महाभागे विद्ये कमललोचने । विश्वरूपे विशालाक्षि विद्यां देहि नमोऽस्तु ते ॥',
  meaning: 'O great Saraswati, goddess of learning with lotus eyes, of universal form and wide eyes — grant us knowledge; we bow to you.',
};

// Figures from last year's puja, as reported by the committee.
export const lastYear = [
  { value: '6,000+', label: 'visitors', bn: 'দর্শনার্থী' },
  { value: '4,000+', label: 'offered pushpanjali', bn: 'পুষ্পাঞ্জলি' },
  { value: '3,500', label: 'served khichuri bhog', bn: 'খিচুড়ি ভোগ' },
  { value: '2', label: 'evenings of culture', bn: 'সাংস্কৃতিক সন্ধ্যা' },
];

// status: 'past' | 'open' | 'soon' | 'closed'
// Newest first: the home page shows the first three.
export const announcements = [
  {
    id: 'magazine-5',
    kind: 'Magazine',
    date: '2026-12-14',
    when: 'Last date: 10 January 2027',
    title: 'Swar o Lipi, 5th edition — call for submissions',
    body: 'Send your stories, poems, memories and art for this year’s edition.',
    link: { label: 'Submit on Google Forms', url: 'https://forms.gle/pGQW2GQxMcrTMGZMA' },
    status: 'open',
  },
  {
    id: 'decoration-meeting',
    kind: 'Meeting',
    date: '2026-12-05',
    when: '5 Dec 2026 · 6:30 PM',
    title: 'Decoration Committee Meeting',
    body: 'At SOM well.',
    status: 'past',
  },
  {
    id: 'drawing',
    kind: 'Registration',
    when: 'To be announced',
    title: 'Drawing Competition for Kids',
    body: 'Registration for the children’s drawing competition at the puja has not begun yet. It will open here soon.',
    // When registration opens: set status to 'open', when to 'Open now', and add
    // link: { label: 'Register on Google Forms', url: 'https://docs.google.com/forms/d/e/1FAIpQLSeA7L1nyHfu1vHr0uqOSKdzsgKSDnVw_eVP-qQK8-5Cl4lVNA/viewform' },
    status: 'soon',
  },
  {
    id: 'gm1',
    kind: 'Meeting',
    date: '2026-11-27',
    when: '27 Nov 2026 · 6:00 PM',
    title: '1st General Meeting',
    body: 'Seminar Hall, 1st floor, MEMS. Updates about the next meeting will be shared shortly.',
    status: 'past',
  },
  {
    id: 'cultural-reg',
    kind: 'Registration',
    when: '',
    title: 'Cultural programme and other registrations',
    body: 'We are not accepting any more responses. Registration closed.',
    status: 'closed',
  },
];

// Puja schedule, from the printed invitation card. start is the time in IST (+05:30);
// end is optional (used for "Now" on the Schedule page and in the calendar file).
export const schedule = {
  note: 'Puja starts at 7:00 AM on Thursday 11 February.',
  days: [
    {
      id: 'day-1',
      day: 'Thu 11',
      month: 'February',
      date: '2027-02-11',
      label: 'Day 1',
      title: 'Puja day',
      bnTitle: 'পূজার দিন',
      items: [
        { time: '7:00 AM', start: '07:00', name: 'Puja starts', bn: 'পূজা আরম্ভ', icon: 'kalash' },
        { time: '9:30 AM', start: '09:30', name: 'Pushpanjali', bn: 'পুষ্পাঞ্জলি', icon: 'pushpanjali' },
        { time: '11:00 AM', start: '11:00', name: 'Hatekhori', bn: 'হাতেখড়ি', icon: 'slate', note: 'Little ones write their first letters before Ma.' },
        { time: '11:45 AM', start: '11:45', name: 'Arati', bn: 'আরতি', icon: 'lamp' },
        { time: '12:00 – 2:00 PM', start: '12:00', end: '14:00', name: 'Bhog', bn: 'ভোগ', icon: 'bhog', note: 'Bhog prasad for everyone who comes.' },
        { time: '12:30 PM', start: '12:30', name: 'Hom', bn: 'হোম', icon: 'fire' },
        { time: '3:00 PM', start: '15:00', name: 'Drawing competition', bn: 'অঙ্কন প্রতিযোগিতা', icon: 'brush', note: 'For the young artists.' },
        { time: '7:00 PM', start: '19:00', name: 'Sandhya Arati', bn: 'সন্ধ্যা আরতি', icon: 'diya' },
        { time: '7:30 PM', start: '19:30', name: 'Cultural programme', bn: 'সাংস্কৃতিক অনুষ্ঠান', icon: 'music', note: 'Students, faculty and staff of IIT Bombay on stage.' },
      ],
    },
    {
      id: 'day-2',
      day: 'Fri 12',
      month: 'February',
      date: '2027-02-12',
      label: 'Day 2',
      title: 'Second day',
      bnTitle: 'দ্বিতীয় দিন',
      items: [
        { time: '11:00 AM', start: '11:00', name: 'Dadhikarma', bn: 'দধিকর্ম', icon: 'pot' },
        { time: '2:30 PM', start: '14:30', name: 'Boron and sindoor khela', bn: 'বরণ ও সিঁদুর খেলা', icon: 'sindoor' },
        { time: '4:00 PM', start: '16:00', name: 'Bisarjan', bn: 'বিসর্জন', icon: 'waves', note: 'We bid Ma farewell until next year.' },
        { time: '6:00 PM', start: '18:00', name: 'Cultural programme', bn: 'সাংস্কৃতিক সন্ধ্যা', icon: 'music', note: 'Students, faculty and staff of IIT Bombay on stage.' },
      ],
    },
  ],
};

// Cultural programme, shown in the popup on the Schedule page.
// Add each performance to its evening's items, in running order, for example:
//   { time: '7:30 PM', title: 'Rabindra Sangeet', by: 'Students of Hostel 12', kind: 'Song' },
// time and kind are optional. While an evening has no items, it shows "Running order coming soon".
export const culturalProgramme = {
  intro: 'Both evenings belong to the performers: students, faculty and staff of IIT Bombay.',
  evenings: [
    { day: 'Day 1', date: 'Thursday 11 February', start: '7:30 PM', bn: 'সাংস্কৃতিক অনুষ্ঠান', items: [] },
    { day: 'Day 2', date: 'Friday 12 February', start: '6:00 PM', bn: 'সাংস্কৃতিক সন্ধ্যা', items: [] },
  ],
};

export const magazine = {
  name: 'স্বর ও লিপি',
  nameEn: 'Swar o Lipi',
  site: 'https://www.swarolipi.com/',
  editor: 'Swarnila Panigrahi',
  editions: [
    { n: '1st', year: 2023, text: 'The inaugural edition, born with the puja’s cultural festival.' },
    { n: '2nd', year: 2024, text: 'The second edition.' },
    { n: '3rd', year: 2025, text: 'Released digitally on puja day.' },
    { n: '4th', year: 2026, text: 'Theme “যা ইচ্ছে তাই” — anything you like. Released 23 January 2026.' },
    { n: '5th', year: 2027, text: 'Launching on puja day, 11 February 2027. Submissions open until 10 January 2027.', current: true },
  ],
};

export const forms = {
  joinTeam: 'https://forms.gle/32e3BGRRwrBNnXVj6',
  alumni: 'https://docs.google.com/forms/d/e/1FAIpQLSeLOkagSITxrcQOebH1VlKJw-yORj5pm0BaBftmVqINMaZj2Q/viewform',
  magazine: 'https://forms.gle/pGQW2GQxMcrTMGZMA',
  cultural: 'https://docs.google.com/forms/d/e/1FAIpQLSdsDJnK9l-FJb6wuKFksMnTil3dRPFruEOYyqn2By1pfWghNg/viewform',
};

// Home-page carousel: moments from Puja 2026 (photos from the general-meeting deck).
// w and h are the image's pixel size, so the strip can lay out before photos load.
const M = './photos/2026/moments/';
export const moments = [
  { src: M + '01-gate.jpg', w: 1260, h: 736, bn: 'তোরণ', en: 'The welcome gate', note: 'Lit up for the night on the road to the pandal.' },
  { src: M + '02-alpana-entrance.jpg', w: 675, h: 900, bn: 'আলপনা', en: 'Alpana at the entrance', note: 'Painted on the road outside the pandal.' },
  { src: M + '03-pushpanjali.jpg', w: 1355, h: 900, bn: 'পুষ্পাঞ্জলি', en: 'Pushpanjali', note: 'The hall fills up for anjali.' },
  { src: M + '04-hatekhori.jpg', w: 633, h: 609, bn: 'হাতেখড়ি', en: 'Hatekhori', note: 'A little one writes her first letters before Ma.' },
  { src: M + '05-bhog.jpg', w: 1207, h: 805, bn: 'ভোগ', en: 'Khichuri bhog', note: 'Bhog prasad for everyone who comes.' },
  { src: M + '06-ankan.jpg', w: 1405, h: 900, bn: 'অঙ্কন প্রতিযোগিতা', en: 'Drawing competition', note: 'Young artists at work.' },
  { src: M + '07-cultural-dance.jpg', w: 787, h: 407, bn: 'সাংস্কৃতিক সন্ধ্যা', en: 'Cultural evening', note: 'Dance on the pandal stage.' },
  { src: M + '08-cultural-play.jpg', w: 593, h: 395, bn: 'সাংস্কৃতিক সন্ধ্যা', en: 'Cultural evening', note: 'The youngest performers take the stage.' },
  { src: M + '09-cultural-duet.jpg', w: 737, h: 399, bn: 'সাংস্কৃতিক সন্ধ্যা', en: 'Cultural evening', note: 'Dance with live music.' },
  { src: M + '10-cultural-song.jpg', w: 585, h: 419, bn: 'সাংস্কৃতিক সন্ধ্যা', en: 'Cultural evening', note: 'Song and keyboard.' },
  { src: M + '10b-children-on-stage.jpg', w: 2069, h: 900, bn: 'সাংস্কৃতিক সন্ধ্যা', en: 'Cultural evening', note: 'The children’s group on stage.' },
  { src: M + '10c-play.jpg', w: 2000, h: 900, bn: 'নাটক', en: 'The play', note: 'A scene from the evening’s play.' },
  { src: M + '10d-curtain-call.jpg', w: 1875, h: 900, bn: 'সাংস্কৃতিক সন্ধ্যা', en: 'Curtain call', note: 'The cast takes a bow.' },
  { src: M + '11-dodhikorma.jpg', w: 757, h: 505, bn: 'দধিকর্মা', en: 'Dodhikorma', note: 'Dhunuchi before Ma on the day after the puja.' },
  { src: M + '12-bisorjon.jpg', w: 1200, h: 900, bn: 'বিসর্জন', en: 'Bisorjon', note: 'Ma’s farewell on the lake.' },
  { src: M + '13-decor-painting.jpg', w: 860, h: 800, bn: 'মণ্ডপসজ্জা', en: 'Decorating the pandal', note: 'The mask backdrop, painted by hand.' },
  { src: M + '14-decor-night.jpg', w: 860, h: 800, bn: 'অক্লান্ত পরিশ্রম', en: 'Late-night work', note: 'Volunteers drawing alpana into the night.' },
  { src: M + '15-alpana-spiral.jpg', w: 860, h: 801, bn: 'আলপনা', en: 'Alpana', note: 'A spiral ringed with dancing figures.' },
  { src: M + '16-alpana-star.jpg', w: 1200, h: 900, bn: 'আলপনা', en: 'Alpana', note: 'A star-shaped alpana in full colour.' },
  { src: M + '17-team.jpg', w: 1200, h: 900, bn: 'স্মৃতির পাতা', en: 'The team', note: 'The 2026 committee and volunteers in front of the mask wall.' },
];

const A = './photos/2026/album/';
const album2026 = [
  ['img20260123083935.jpg', 'Ma Saraswati in the 2026 pandal, before the hand-painted mask wall'],
  ['img20260123085003.jpg', 'Ma Saraswati, a closer view'],
  ['img20260123090307.jpg', 'A star-shaped alpana outside the pandal'],
  ['img20260123205013.jpg', 'Children on stage at the cultural evening'],
  ['img20260123205619.jpg', 'Performers on the cultural evening stage'],
  ['img20260123205904.jpg', 'On stage at the cultural evening'],
  ['img20260123214815.jpg', 'A scene on stage'],
  ['img20260123215130.jpg', 'A scene from the play'],
  ['img20260123215639.jpg', 'The cast on stage'],
  ['img20260123215644.jpg', 'Curtain call'],
  ['img20260123230335.jpg', 'Late night at the pandal with Ma'],
  ['img20260124181413.jpg', 'Bisorjon on the lake'],
  ['img_20260125_121957.jpg', 'Hand-painted masks for the pandal'],
].map(([f, alt]) => ({ src: A + f, thumb: A + 'thumbs/' + f, alt }));

export const teamPhoto = {
  src: './photos/2026/team-2026.jpg',
  small: './photos/2026/team-2026-1000.jpg',
  w: 1800,
  h: 1350,
  alt: 'The Saraswati Puja 2026 committee and volunteers, smiling together in front of the hand-painted mask wall',
};

// Group photos that fade one into the next behind "The people behind the puja" on the home page.
// To add one: resize it to 1800px and 1000px wide, put both in public/photos/2026/, and add a line here.
export const familyPhotos = [
  teamPhoto,
  {
    src: './photos/2026/group-2026-pratima.jpg',
    small: './photos/2026/group-2026-pratima-1000.jpg',
    w: 1800,
    h: 1200,
    alt: 'Volunteers waving and cheering around Ma Saraswati in front of the mask wall',
  },
  {
    src: './photos/2026/group-2026-sindoor.jpg',
    small: './photos/2026/group-2026-sindoor-1000.jpg',
    w: 1800,
    h: 1200,
    alt: 'Colour-smeared volunteers dancing in a circle outside the pandal',
  },
];

// Add photos per year: { src: './photos/2026/anjali.jpg', thumb: './photos/2026/anjali-small.jpg', alt: 'Pushpanjali' }
// Put the files in public/photos/<year>/. `thumb` is optional (a smaller copy for the grid).
export const gallery = [
  { year: 2026, link: 'https://docs.google.com/spreadsheets/d/1UAJ_WEOiWVqmubUGfsj4hqQpFsjFAZsu9sMdFpHfl5k/edit?gid=0#gid=0', linkLabel: '2026 memories', courtesy: 'Arijit Das Adhikary', photos: [
    // The first four 2026 photos were all of Ma Saraswati in the pandal; only the clearest one is kept.
    { src: './photos/2026/pratima.jpg', thumb: './photos/2026/pratima-thumb.jpg', alt: 'Ma Saraswati with her veena and swan, Saraswati Puja 2026' },
    ...album2026.slice(2),
    ...moments.map((m) => ({ src: m.src, thumb: m.src.replace(/([^/]+)$/, 'thumbs/$1'), alt: `${m.en}: ${m.note}` })),
  ] },
  { year: 2025, link: 'https://1drv.ms/f/c/b4a270fbcc1c11d6/IgDz1dg2aDv6Q66JT6LJ5-eZAQxpzIzkOxy53AcRtZTG7jo', linkLabel: 'Pujo 2025', courtesy: 'Arijit Das Adhikary', photos: [
    { src: './photos/2025/pujo-2025-01.jpg', thumb: './photos/2025/thumbs/pujo-2025-01.jpg', alt: 'Ma Saraswati in the 2025 pandal, framed by marigold garlands' },
    { src: './photos/2025/pujo-2025-02.jpg', thumb: './photos/2025/thumbs/pujo-2025-02.jpg', alt: 'Close-up of Ma Saraswati with her veena, Puja 2025' },
    { src: './photos/2025/pujo-2025-03.jpg', thumb: './photos/2025/thumbs/pujo-2025-03.jpg', alt: 'Ma Saraswati with marigold garlands during the puja' },
    { src: './photos/2025/pujo-2025-04.jpg', thumb: './photos/2025/thumbs/pujo-2025-04.jpg', alt: 'Devotees gathered in the pandal before Ma Saraswati' },
    { src: './photos/2025/pujo-2025-05.jpg', thumb: './photos/2025/thumbs/pujo-2025-05.jpg', alt: 'A full pandal under the pink and white canopy' },
    { src: './photos/2025/pujo-2025-06.jpg', thumb: './photos/2025/thumbs/pujo-2025-06.jpg', alt: 'The 2025 committee with Ma Saraswati' },
    { src: './photos/2025/pujo-2025-07.jpg', thumb: './photos/2025/thumbs/pujo-2025-07.jpg', alt: 'A classical dance performance on the cultural evening' },
    { src: './photos/2025/pujo-2025-08.jpg', thumb: './photos/2025/thumbs/pujo-2025-08.jpg', alt: 'The dancer against a burst of light on stage' },
    { src: './photos/2025/pujo-2025-09.jpg', thumb: './photos/2025/thumbs/pujo-2025-09.jpg', alt: 'A flute performance on the cultural evening' },
    { src: './photos/2025/pujo-2025-12.jpg', thumb: './photos/2025/thumbs/pujo-2025-12.jpg', alt: 'The cast of the play together on stage after the performance' },
    { src: './photos/2025/pujo-2025-10.jpg', thumb: './photos/2025/thumbs/pujo-2025-10.jpg', alt: 'Volunteers carrying Ma Saraswati' },
    { src: './photos/2025/pujo-2025-11.jpg', thumb: './photos/2025/thumbs/pujo-2025-11.jpg', alt: 'Ma Saraswati on the truck for bisarjan' },
  ] },
  { year: 2024, link: 'https://1drv.ms/f/c/b4a270fbcc1c11d6/IgAaHaE4C1_HQYiz6zzFNy-PAU-qhleukoNPdmMZ5MKX8OE', linkLabel: 'Pujo 2024', courtesy: 'Arijit Das Adhikary', photos: [
    { src: './photos/2024/pujo-2024-01.jpg', thumb: './photos/2024/thumbs/pujo-2024-01.jpg', pos: 'center 52%', alt: 'Ma Saraswati in white and silver, with marigold garlands, Puja 2024' },
    { src: './photos/2024/pujo-2024-02.jpg', thumb: './photos/2024/thumbs/pujo-2024-02.jpg', alt: 'The priest performing the puja before Ma Saraswati' },
    { src: './photos/2024/pujo-2024-03.jpg', thumb: './photos/2024/thumbs/pujo-2024-03.jpg', alt: 'The priest offering flowers at the pratima' },
    { src: './photos/2024/pujo-2024-04.jpg', thumb: './photos/2024/thumbs/pujo-2024-04.jpg', alt: 'Devotees gathered before Ma Saraswati in the 2024 pandal' },
    { src: './photos/2024/pujo-2024-05.jpg', thumb: './photos/2024/thumbs/pujo-2024-05.jpg', alt: 'A colourful alpana with diyas outside the pandal' },
    { src: './photos/2024/pujo-2024-06.jpg', thumb: './photos/2024/thumbs/pujo-2024-06.jpg', alt: 'Visitors together on puja day' },
  ] },
  { year: 2023, link: 'https://1drv.ms/f/c/b4a270fbcc1c11d6/IgANnggUeKCARa9Z7WLzn-_9AQndoQSfJkF9cHlYHFHlQeQ', linkLabel: 'Pujo 2023', courtesy: 'Arijit Das Adhikary', photos: [
    { src: './photos/2023/pujo-2023-01.jpg', thumb: './photos/2023/thumbs/pujo-2023-01.jpg', alt: 'Ma Saraswati, a close view of the 2023 pratima' },
    { src: './photos/2023/pujo-2023-02.jpg', thumb: './photos/2023/thumbs/pujo-2023-02.jpg', alt: 'Ma Saraswati with her veena, Puja 2023' },
    { src: './photos/2023/pujo-2023-03.jpg', thumb: './photos/2023/thumbs/pujo-2023-03.jpg', alt: 'Ma Saraswati garlanded in marigold, seen past a devotee' },
    { src: './photos/2023/pujo-2023-04.jpg', thumb: './photos/2023/thumbs/pujo-2023-04.jpg', alt: 'Bhog plates laid out in the pandal' },
    { src: './photos/2023/pujo-2023-05.jpg', thumb: './photos/2023/thumbs/pujo-2023-05.jpg', alt: 'Volunteers serving khichuri bhog' },
    { src: './photos/2023/pujo-2023-06.jpg', thumb: './photos/2023/thumbs/pujo-2023-06.jpg', alt: 'Bhog being served to visitors' },
    { src: './photos/2023/pujo-2023-07.jpg', thumb: './photos/2023/thumbs/pujo-2023-07.jpg', alt: 'Singers and musicians on the cultural evening' },
    { src: './photos/2023/pujo-2023-08.jpg', thumb: './photos/2023/thumbs/pujo-2023-08.jpg', alt: 'A song with harmonium and tabla' },
    { src: './photos/2023/pujo-2023-09.jpg', thumb: './photos/2023/thumbs/pujo-2023-09.jpg', alt: 'Young actors in crowns on stage' },
    { src: './photos/2023/pujo-2023-10.jpg', thumb: './photos/2023/thumbs/pujo-2023-10.jpg', alt: 'A scene from the children’s play' },
    { src: './photos/2023/pujo-2023-11.jpg', thumb: './photos/2023/thumbs/pujo-2023-11.jpg', alt: 'Reciting on stage' },
    { src: './photos/2023/pujo-2023-12.jpg', thumb: './photos/2023/thumbs/pujo-2023-12.jpg', alt: 'A recitation on the cultural evening' },
    { src: './photos/2023/pujo-2023-13.jpg', thumb: './photos/2023/thumbs/pujo-2023-13.jpg', alt: 'Two performers in saris on stage' },
    { src: './photos/2023/pujo-2023-14.jpg', thumb: './photos/2023/thumbs/pujo-2023-14.jpg', alt: 'A solo dance in yellow' },
    { src: './photos/2023/pujo-2023-15.jpg', thumb: './photos/2023/thumbs/pujo-2023-15.jpg', alt: 'A group dance on the cultural evening' },
    { src: './photos/2023/pujo-2023-16.jpg', thumb: './photos/2023/thumbs/pujo-2023-16.jpg', alt: 'Dancing among the audience' },
    { src: './photos/2023/pujo-2023-17.jpg', thumb: './photos/2023/thumbs/pujo-2023-17.jpg', alt: 'An expressive solo dance' },
    { src: './photos/2023/pujo-2023-18.jpg', thumb: './photos/2023/thumbs/pujo-2023-18.jpg', alt: 'A singer with a dotara' },
    { src: './photos/2023/pujo-2023-19.jpg', thumb: './photos/2023/thumbs/pujo-2023-19.jpg', alt: 'On stage at the cultural evening' },
    { src: './photos/2023/pujo-2023-20.jpg', thumb: './photos/2023/thumbs/pujo-2023-20.jpg', alt: 'Ma Saraswati carried out for bisarjan' },
  ] },
];

export const currentTeam = {
  year: 2027,
  president: 'Prof. Amartya Mukhopadhyay',
  groups: [
    { role: 'Student General Secretaries', people: ['Supriyo Samanta', 'Mahima Saha'] },
    { role: 'Finance', people: ['Indrashis Gain', 'Sayak Datta', 'Sumit Garai', 'Milan Khanda', 'Soumitro Mukherjee'] },
    { role: 'Logistics', people: ['Ayan Pal', 'Shirshendu Laha'] },
    { role: 'Cultural', people: ['Swarnali Bhattacharyya', 'Jiya Sarkar', 'Biswarup Das'] },
    { role: 'Decoration', people: ['Soumili Dutta', 'Chandreyee Sarkar'] },
    { role: 'Magazine · Swar o Lipi', people: ['Swarnila Panigrahi'] },
    { role: 'Sponsorship', people: ['Rajdeep Poulik', 'Ayan Pal'] },
    { role: 'Website', people: ['Supriyo Samanta'] },
  ],
};

export const pastTeams = [
  {
    year: 2026,
    rows: [
      ['President', 'Prof. Sauvik Banerjee'],
      ['Student Secretary', 'Somdeep Kundu'],
      ['Finance', 'Rajdeep Poulik, Biswarup Das'],
      ['Logistics', 'Rajesh Gorai, Debayan Dasgupta'],
      ['Cultural', 'Monalisa Kesh, Kounik De Sarkar'],
      ['Decoration', 'Anwesha Chakraborty, Saikat Samajdar'],
      ['Magazine', 'Atreyee Roy, Sayak Datta'],
      ['Website', 'Kounik De Sarkar'],
    ],
  },
  {
    year: 2025,
    rows: [
      ['President', 'Prof. Sagar Mitra'],
      ['Student Secretary', 'Pallab Sinha'],
      ['Finance', 'Ritwik Roy'],
      ['Logistics', 'Surajit'],
      ['Cultural', 'Haimanti Mukherjee'],
      ['Decoration', 'Saikat Samajdar'],
      ['Magazine & Website', 'Sambit, Ritwik, Saikat'],
    ],
  },
  {
    year: 2024,
    rows: [
      ['President', 'Prof. Prasenjit Ghosh'],
      ['Student Secretary', 'Devdyuti Bose'],
      ['Finance', 'Indranil Paul, Ritwik Roy, Soumyadip Chatterjee, Sayan Dhani, Anik Chakraborty'],
      ['Sponsorship', 'Kaustav Mondal, Devdyuti Bose'],
      ['Logistics', 'Kaustav Mondal, Pallab Sinha, Devdyuti Bose'],
      ['Cultural', 'Haimanti Mukherjee, Ditipriya Mukherjee, Rahul Naskar'],
      ['Decoration', 'Soumyajit Basak, Sayan Dhani, Parijat Das'],
      ['Magazine', 'Sayak Dhar, Saswata Ganguly, Spandan Saha'],
      ['Website', 'Sayak Dhar, Parijat Das'],
    ],
  },
  {
    year: 2023,
    rows: [
      ['President', 'Prof. Sandip Kar'],
      ['Student Secretary', 'Parijat Das'],
      ['Finance', 'Dibyendu Biswas, Aritra Sen, Devdyuti Bose'],
      ['Logistics', 'Kaustav Mondal, Dibyendu Biswas, Devdyuti Bose'],
      ['Cultural', 'Subhankar Dutta, Nupur Goswami, Abhinanda Sengupta'],
      ['Decoration', 'Sayan Dhani, Parijat Das, Anik Paul'],
      ['Magazine', 'Subhankar Dutta, Rupam Mondal, Dibyendu Ghosh, Parijat Das'],
      ['Website', 'Parijat Das'],
    ],
  },
];

export const venue = {
  // Matches the committee's route map (public/photos/venue-map.jpg).
  walking: 'Follow the dotted lines on the map: along Lake Side Road by the lake, the short path near Himadri Building, or from the Gateway Plaza side.',
  car: 'Enter through the Main Gate on Jogeshwari–Vikhroli Link Road and follow the solid line on the map, past White House Building and Himadri Building, on to Lake Side Road and the hall.',
};

// History page. Only facts the committee has on record go here.
// origin: fill in the story of how the puja began on campus (paragraphs as strings); while empty,
// the page asks alumni to share what they remember.
export const history = {
  origin: [],
  traditions: [
    { icon: 'pushpanjali', name: 'Pushpanjali', bn: 'পুষ্পাঞ্জলি', text: 'Students, families and faculty offer flowers to Ma together, a few thousand of them on the morning of the puja.' },
    { icon: 'slate', name: 'Hatekhori', bn: 'হাতেখড়ি', text: 'The youngest children of campus write their first letters before Ma.' },
    { icon: 'bhog', name: 'Khichuri bhog', bn: 'খিচুড়ি ভোগ', text: 'Bhog prasad is served to everyone who comes, residents and visitors alike.' },
    { icon: 'music', name: 'Two cultural evenings', bn: 'সাংস্কৃতিক সন্ধ্যা', text: 'Song, dance and drama by the students, faculty and staff of IIT Bombay.' },
    { icon: 'brush', name: 'Swar o Lipi', bn: 'স্বর ও লিপি', text: 'Our Bengali magazine of stories, poems, memories and art, released on puja day since 2023.' },
    { icon: 'waves', name: 'Bisarjan', bn: 'বিসর্জন', text: 'On the second day we bid Ma farewell, after boron and sindoor khela.' },
  ],
};

// Website credits, shown at the bottom of every page.
export const credits = {
  builtBy: ['Supriyo Samanta', 'Arko Bisui'],
  thanks: [
    { name: 'Somdeep Kundu', for: 'the idea' },
    { name: 'Anwesha', for: 'design' },
    { name: 'Swarnila Panigrahi', for: 'music' },
  ],
};

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'magazine', label: 'Magazine' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'teams', label: 'Teams' },
  { id: 'history', label: 'History' },
  { id: 'alumni-connect', label: 'Alumni Connect' },
  { id: 'venue', label: 'Venue' },
];
