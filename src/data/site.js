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
  upi: '2724101083768@canara',
  upiQr: './photos/donate-qr.png', // the bank's QR for the same UPI ID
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
    when: 'Last date: 15 January 2027',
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
  // This year's theme: main line and second line.
  theme: ['Through the Shades of Life', 'Stories Beyond the Surface'],
  editions: [
    { n: '1st', year: 2023, text: 'The inaugural edition, born with the puja’s cultural festival.', link: 'https://www.swarolipi.com/magazine-2023' },
    { n: '2nd', year: 2024, text: 'The second edition.', link: 'https://www.swarolipi.com/magazine-2024' },
    { n: '3rd', year: 2025, text: 'Released digitally on puja day.', link: 'https://www.swarolipi.com/magazine-2025' },
    { n: '4th', year: 2026, text: 'Theme “যা ইচ্ছে তাই” — anything you like. Released 23 January 2026.', link: 'https://www.swarolipi.com/magazine' },
    { n: '5th', year: 2027, text: 'Theme “Through the Shades of Life: Stories Beyond the Surface”. Launching on puja day, 11 February 2027. Submissions open until 15 January 2027.', current: true },
  ],
};

export const forms = {
  joinTeam: 'https://forms.gle/32e3BGRRwrBNnXVj6',
  alumni: 'https://docs.google.com/forms/d/e/1FAIpQLSf1V6_4XB9uqQJqsPUBfb9ewAaQQ9JqRKB6NpXqMp7Ca7yUkg/viewform',
  magazine: 'https://docs.google.com/forms/d/e/1FAIpQLSdKDBAcxfibYYnRyOK6c1GMGziZ_G3s54ijAg7hbcJAaZX5nA/viewform',
  cultural: 'https://docs.google.com/forms/d/e/1FAIpQLSdsDJnK9l-FJb6wuKFksMnTil3dRPFruEOYyqn2By1pfWghNg/viewform',
  // Set to false to reopen cultural registration next year.
  culturalClosed: true,
  // "Share your memories" on the History page. Paste the Google Form link here; while it is empty the button opens an email instead.
  memories: 'https://docs.google.com/forms/d/15KiNKWwWOV7htS6dA2AyLoShDcHBwH20nPlE1B7Y_qc/viewform',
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
    { src: './photos/2025/pujo-2025-01.jpg', thumb: './photos/2025/thumbs/pujo-2025-01.jpg', alt: "Ma Saraswati in the 2025 pandal, with hand-painted scenes of old Kolkata on the drapes" },
    { src: './photos/2025/pujo-2025-02.jpg', thumb: './photos/2025/thumbs/pujo-2025-02.jpg', alt: "Close-up of Ma Saraswati, Puja 2025" },
    { src: './photos/2025/pujo-2025-03.jpg', thumb: './photos/2025/thumbs/pujo-2025-03.jpg', alt: "A hand-painted drape of old Kolkata hanging in the pandal" },
    { src: './photos/2025/pujo-2025-04.jpg', thumb: './photos/2025/thumbs/pujo-2025-04.jpg', alt: "A hand-painted face with rainbow spectacles, part of the 2025 decor" },
    { src: './photos/2025/pujo-2025-05.jpg', thumb: './photos/2025/thumbs/pujo-2025-05.jpg', alt: "Devotees with folded hands during pushpanjali" },
    { src: './photos/2025/pujo-2025-06.jpg', thumb: './photos/2025/thumbs/pujo-2025-06.jpg', alt: "Plates of fruit prasad laid out for devotees" },
    { src: './photos/2025/pujo-2025-07.jpg', thumb: './photos/2025/thumbs/pujo-2025-07.jpg', alt: "Devotees sharing bhog under the canopy" },
    { src: './photos/2025/pujo-2025-08.jpg', thumb: './photos/2025/thumbs/pujo-2025-08.jpg', alt: "Guests in sarees and dhoti-panjabi at the puja" },
    { src: './photos/2025/pujo-2025-09.jpg', thumb: './photos/2025/thumbs/pujo-2025-09.jpg', alt: "Children at the drawing competition" },
    { src: './photos/2025/pujo-2025-10.jpg', thumb: './photos/2025/thumbs/pujo-2025-10.jpg', alt: "Singers on stage on the cultural evening" },
    { src: './photos/2025/pujo-2025-11.jpg', thumb: './photos/2025/thumbs/pujo-2025-11.jpg', alt: "A dance performance on the cultural evening" },
    { src: './photos/2025/pujo-2025-12.jpg', thumb: './photos/2025/thumbs/pujo-2025-12.jpg', alt: "A dancer performing before a projected portrait" },
    { src: './photos/2025/pujo-2025-13.jpg', thumb: './photos/2025/thumbs/pujo-2025-13.jpg', alt: "The 2025 team together with Ma Saraswati" },
    { src: './photos/2025/pujo-2025-14.jpg', thumb: './photos/2025/thumbs/pujo-2025-14.jpg', alt: "A happy selfie with the team" },
    { src: './photos/2025/pujo-2025-15.jpg', thumb: './photos/2025/thumbs/pujo-2025-15.jpg', alt: "Ma Saraswati by Powai Lake before bisarjan" },
    { src: './photos/2025/pujo-2025-16.jpg', thumb: './photos/2025/thumbs/pujo-2025-16.jpg', alt: "Bisarjan in Powai Lake" },
  ] },
  { year: 2024, link: 'https://1drv.ms/f/c/b4a270fbcc1c11d6/IgAaHaE4C1_HQYiz6zzFNy-PAU-qhleukoNPdmMZ5MKX8OE', linkLabel: 'Pujo 2024', courtesy: 'Arijit Das Adhikary', photos: [
    { src: './photos/2024/pujo-2024-01.jpg', thumb: './photos/2024/thumbs/pujo-2024-01.jpg', alt: "Ma Saraswati in white and silver in the 2024 pandal" },
    { src: './photos/2024/pujo-2024-02.jpg', thumb: './photos/2024/thumbs/pujo-2024-02.jpg', alt: "Close-up of Ma Saraswati, Puja 2024" },
    { src: './photos/2024/pujo-2024-03.jpg', thumb: './photos/2024/thumbs/pujo-2024-03.jpg', alt: "Devotees gathered before Ma Saraswati" },
    { src: './photos/2024/pujo-2024-04.jpg', thumb: './photos/2024/thumbs/pujo-2024-04.jpg', alt: "A full pandal under the yellow and white canopy" },
    { src: './photos/2024/pujo-2024-05.jpg', thumb: './photos/2024/thumbs/pujo-2024-05.jpg', alt: "Volunteers serving khichuri bhog" },
    { src: './photos/2024/pujo-2024-06.jpg', thumb: './photos/2024/thumbs/pujo-2024-06.jpg', alt: "Guests sitting down to bhog" },
    { src: './photos/2024/pujo-2024-07.jpg', thumb: './photos/2024/thumbs/pujo-2024-07.jpg', alt: "Swar o Lipi being launched on stage" },
    { src: './photos/2024/pujo-2024-08.jpg', thumb: './photos/2024/thumbs/pujo-2024-08.jpg', alt: "The cast of the play on stage" },
    { src: './photos/2024/pujo-2024-09.jpg', thumb: './photos/2024/thumbs/pujo-2024-09.jpg', alt: "An actor in costume during the play" },
    { src: './photos/2024/pujo-2024-10.jpg', thumb: './photos/2024/thumbs/pujo-2024-10.jpg', alt: "Children performing on stage" },
    { src: './photos/2024/pujo-2024-11.jpg', thumb: './photos/2024/thumbs/pujo-2024-11.jpg', alt: "Performers and guests together on stage" },
    { src: './photos/2024/pujo-2024-12.jpg', thumb: './photos/2024/thumbs/pujo-2024-12.jpg', alt: "The 2024 team in the pandal" },
    { src: './photos/2024/pujo-2024-13.jpg', thumb: './photos/2024/thumbs/pujo-2024-13.jpg', alt: "Volunteers dancing through dhunuchi smoke" },
    { src: './photos/2024/pujo-2024-14.jpg', thumb: './photos/2024/thumbs/pujo-2024-14.jpg', alt: "Carrying Ma Saraswati out for bisarjan" },
    { src: './photos/2024/pujo-2024-15.jpg', thumb: './photos/2024/thumbs/pujo-2024-15.jpg', alt: "Everyone together by Powai Lake before bisarjan" },
    { src: './photos/2024/pujo-2024-16.jpg', thumb: './photos/2024/thumbs/pujo-2024-16.jpg', alt: "Bisarjan in Powai Lake" },
  ] },
  { year: 2023, link: 'https://1drv.ms/f/c/b4a270fbcc1c11d6/IgANnggUeKCARa9Z7WLzn-_9AQndoQSfJkF9cHlYHFHlQeQ', linkLabel: 'Pujo 2023', courtesy: 'Arijit Das Adhikary', photos: [
    { src: './photos/2023/pujo-2023-01.jpg', thumb: './photos/2023/thumbs/pujo-2023-01.jpg', alt: "Ma Saraswati, a close view of the 2023 pratima" },
    { src: './photos/2023/pujo-2023-02.jpg', thumb: './photos/2023/thumbs/pujo-2023-02.jpg', alt: "The priest performing the puja before Ma Saraswati" },
    { src: './photos/2023/pujo-2023-03.jpg', thumb: './photos/2023/thumbs/pujo-2023-03.jpg', alt: "Devotees with folded hands during pushpanjali" },
    { src: './photos/2023/pujo-2023-04.jpg', thumb: './photos/2023/thumbs/pujo-2023-04.jpg', alt: "Hate khori: a child writes their first letters on a slate" },
    { src: './photos/2023/pujo-2023-05.jpg', thumb: './photos/2023/thumbs/pujo-2023-05.jpg', alt: "Children at the drawing competition" },
    { src: './photos/2023/pujo-2023-06.jpg', thumb: './photos/2023/thumbs/pujo-2023-06.jpg', alt: "Volunteers at the bhog counter" },
    { src: './photos/2023/pujo-2023-07.jpg', thumb: './photos/2023/thumbs/pujo-2023-07.jpg', alt: "Serving bhog to guests" },
    { src: './photos/2023/pujo-2023-16.jpg', thumb: './photos/2023/thumbs/pujo-2023-16.jpg', alt: "Devotees in festive clothes waiting in line for bhog under the flower canopy" },
    { src: './photos/2023/pujo-2023-08.jpg', thumb: './photos/2023/thumbs/pujo-2023-08.jpg', alt: "Musicians performing on the cultural evening" },
    { src: './photos/2023/pujo-2023-09.jpg', thumb: './photos/2023/thumbs/pujo-2023-09.jpg', alt: "Children performing on stage" },
    { src: './photos/2023/pujo-2023-10.jpg', thumb: './photos/2023/thumbs/pujo-2023-10.jpg', alt: "Friends greeting each other in the pandal" },
    { src: './photos/2023/pujo-2023-11.jpg', thumb: './photos/2023/thumbs/pujo-2023-11.jpg', alt: "The 2023 committee and friends together at night" },
    { src: './photos/2023/pujo-2023-12.jpg', thumb: './photos/2023/thumbs/pujo-2023-12.jpg', alt: "Volunteers in front of Ma Saraswati" },
    { src: './photos/2023/pujo-2023-13.jpg', thumb: './photos/2023/thumbs/pujo-2023-13.jpg', alt: "Ma Saraswati by Powai Lake before bisarjan" },
    { src: './photos/2023/pujo-2023-14.jpg', thumb: './photos/2023/thumbs/pujo-2023-14.jpg', alt: "All smiles on the way to bisarjan" },
    { src: './photos/2023/pujo-2023-15.jpg', thumb: './photos/2023/thumbs/pujo-2023-15.jpg', alt: "Everyone together by Powai Lake" },
  ] },
  { year: 2022, credits: ['Ripan Das', 'Trirag Chowdhury', 'Subhankar Datta', 'Parijat Das'], photos: [
    { src: './photos/2022/pujo-2022-01.jpg', thumb: './photos/2022/thumbs/pujo-2022-01.jpg', credit: "Ripan Das", alt: "Ma Saraswati in the 2022 pandal, framed by marigolds" },
    { src: './photos/2022/pujo-2022-02.jpg', thumb: './photos/2022/thumbs/pujo-2022-02.jpg', credit: "Trirag Chowdhury", alt: "Ma Saraswati with garlands and her veena" },
    { src: './photos/2022/pujo-2022-03.jpg', thumb: './photos/2022/thumbs/pujo-2022-03.jpg', credit: "Parijat Das", alt: "Close-up of Ma Saraswati" },
    { src: './photos/2022/pujo-2022-04.jpg', thumb: './photos/2022/thumbs/pujo-2022-04.jpg', credit: "Subhankar Datta", alt: "The priest performing the homa" },
    { src: './photos/2022/pujo-2022-05.jpg', thumb: './photos/2022/thumbs/pujo-2022-05.jpg', credit: "Subhankar Datta", alt: "The homa before Ma Saraswati, with an alpana in front" },
    { src: './photos/2022/pujo-2022-06.jpg', thumb: './photos/2022/thumbs/pujo-2022-06.jpg', credit: "Subhankar Datta", alt: "Capturing Ma Saraswati on a phone" },
    { src: './photos/2022/pujo-2022-07.jpg', thumb: './photos/2022/thumbs/pujo-2022-07.jpg', credit: "Trirag Chowdhury", alt: "Blowing the shankh with sindoor-smeared faces" },
    { src: './photos/2022/pujo-2022-08.jpg', thumb: './photos/2022/thumbs/pujo-2022-08.jpg', credit: "Trirag Chowdhury", alt: "A young devotee with sindoor on her forehead" },
    { src: './photos/2022/pujo-2022-09.jpg', thumb: './photos/2022/thumbs/pujo-2022-09.jpg', credit: "Ripan Das", alt: "Guests with Ma Saraswati" },
    { src: './photos/2022/pujo-2022-10.jpg', thumb: './photos/2022/thumbs/pujo-2022-10.jpg', credit: "Ripan Das", alt: "Women in festive sarees with Ma Saraswati" },
    { src: './photos/2022/pujo-2022-11.jpg', thumb: './photos/2022/thumbs/pujo-2022-11.jpg', credit: "Subhankar Datta", alt: "A group photo in the pandal" },
    { src: './photos/2022/pujo-2022-12.jpg', thumb: './photos/2022/thumbs/pujo-2022-12.jpg', credit: "Subhankar Datta", alt: "Friends together before Ma Saraswati" },
    { src: './photos/2022/pujo-2022-13.jpg', thumb: './photos/2022/thumbs/pujo-2022-13.jpg', credit: "Trirag Chowdhury", alt: "A smiling volunteer beside Ma Saraswati" },
    { src: './photos/2022/pujo-2022-14.jpg', thumb: './photos/2022/thumbs/pujo-2022-14.jpg', credit: "Subhankar Datta", alt: "The team gathered around the alpana" },
    { src: './photos/2022/pujo-2022-15.jpg', thumb: './photos/2022/thumbs/pujo-2022-15.jpg', credit: "Trirag Chowdhury", alt: "Friends with Ma Saraswati by Powai Lake at sunset" },
    { src: './photos/2022/pujo-2022-16.jpg', thumb: './photos/2022/thumbs/pujo-2022-16.jpg', credit: "Parijat Das", alt: "Ma Saraswati by the lake before bisarjan" },
    { src: './photos/2022/pujo-2022-17.jpg', thumb: './photos/2022/thumbs/pujo-2022-17.jpg', credit: "Trirag Chowdhury", alt: "Ma Saraswati against the evening light at the lake" },
    { src: './photos/2022/pujo-2022-18.jpg', thumb: './photos/2022/thumbs/pujo-2022-18.jpg', credit: "Trirag Chowdhury", alt: "Bisarjan in Powai Lake" },
  ] },
  { year: 2021, credits: ['Amlan Barai', 'Sarbajeet Dutta'], photos: [
    { src: './photos/2021/pujo-2021-01.jpg', thumb: './photos/2021/thumbs/pujo-2021-01.jpg', credit: "Amlan Barai", alt: "Ma Saraswati in the 2021 pandal, with marigolds and her veena" },
    { src: './photos/2021/pujo-2021-02.jpg', thumb: './photos/2021/thumbs/pujo-2021-02.jpg', credit: "Amlan Barai", alt: "The priest offering arati to Ma Saraswati" },
    { src: './photos/2021/pujo-2021-03.jpg', thumb: './photos/2021/thumbs/pujo-2021-03.jpg', credit: "Amlan Barai", alt: "The priest and a helper performing the puja beside an alpana" },
    { src: './photos/2021/pujo-2021-04.jpg', thumb: './photos/2021/thumbs/pujo-2021-04.jpg', credit: "Amlan Barai", alt: "A hand holding the lit panchapradip during arati" },
    { src: './photos/2021/pujo-2021-05.jpg', thumb: './photos/2021/thumbs/pujo-2021-05.jpg', credit: "Amlan Barai", alt: "Puja offerings in a basket, with a lamp and a brass glass" },
    { src: './photos/2021/pujo-2021-06.jpg', thumb: './photos/2021/thumbs/pujo-2021-06.jpg', credit: "Amlan Barai", alt: "Devotees taking the warmth of the arati flame" },
    { src: './photos/2021/pujo-2021-07.jpg', thumb: './photos/2021/thumbs/pujo-2021-07.jpg', credit: "Amlan Barai", alt: "A child receiving a tilak from her family" },
    { src: './photos/2021/pujo-2021-08.jpg', thumb: './photos/2021/thumbs/pujo-2021-08.jpg', credit: "Amlan Barai", alt: "Ma Saraswati seen past a devotee in a red-bordered saree" },
    { src: './photos/2021/pujo-2021-09.jpg', thumb: './photos/2021/thumbs/pujo-2021-09.jpg', credit: "Sarbajeet Dutta", alt: "Sindoor being offered to Ma Saraswati" },
    { src: './photos/2021/pujo-2021-10.jpg', thumb: './photos/2021/thumbs/pujo-2021-10.jpg', credit: "Sarbajeet Dutta", alt: "Ma Saraswati with a plate of offerings before her" },
  ] },
  { year: 2019, photos: [
    { src: './photos/2019/pujo-2019-01.jpg', thumb: './photos/2019/thumbs/pujo-2019-01.jpg', alt: "A devotee in a white and red saree before Ma Saraswati, Puja 2019" },
    { src: './photos/2019/pujo-2019-02.jpg', thumb: './photos/2019/thumbs/pujo-2019-02.jpg', alt: "Friends taking a selfie in the pandal" },
    { src: './photos/2019/pujo-2019-03.jpg', thumb: './photos/2019/thumbs/pujo-2019-03.jpg', alt: "A little girl and her friend smiling on puja day" },
    { src: './photos/2019/pujo-2019-04.jpg', thumb: './photos/2019/thumbs/pujo-2019-04.jpg', alt: "Friends in festive clothes posing outdoors" },
    { src: './photos/2019/pujo-2019-05.jpg', thumb: './photos/2019/thumbs/pujo-2019-05.jpg', alt: "The hosts of the cultural evening on stage" },
    { src: './photos/2019/pujo-2019-06.jpg', thumb: './photos/2019/thumbs/pujo-2019-06.jpg', alt: "The cultural evening stage under the canopy" },
    { src: './photos/2019/pujo-2019-07.jpg', thumb: './photos/2019/thumbs/pujo-2019-07.jpg', alt: "A dance performance in front of the stage backdrop" },
    { src: './photos/2019/pujo-2019-08.jpg', thumb: './photos/2019/thumbs/pujo-2019-08.jpg', alt: "Dancers performing with musicians on stage" },
    { src: './photos/2019/pujo-2019-09.jpg', thumb: './photos/2019/thumbs/pujo-2019-09.jpg', alt: "Dancers and singers seated together on stage" },
    { src: './photos/2019/pujo-2019-10.jpg', thumb: './photos/2019/thumbs/pujo-2019-10.jpg', alt: "Dancers in red and gold on the cultural evening" },
    { src: './photos/2019/pujo-2019-11.jpg', thumb: './photos/2019/thumbs/pujo-2019-11.jpg', alt: "Dancers in red-bordered sarees performing" },
    { src: './photos/2019/pujo-2019-12.jpg', thumb: './photos/2019/thumbs/pujo-2019-12.jpg', alt: "A group dance in traditional sarees" },
  ] },
  { year: 2018, photos: [
    { src: './photos/2018/pujo-2018-01.jpg', thumb: './photos/2018/thumbs/pujo-2018-01.jpg', alt: "Ma Saraswati with her intricate white shola crown, Puja 2018" },
    { src: './photos/2018/pujo-2018-02.jpg', thumb: './photos/2018/thumbs/pujo-2018-02.jpg', alt: "The priest performing the homa with devotees beside him" },
    { src: './photos/2018/pujo-2018-03.jpg', thumb: './photos/2018/thumbs/pujo-2018-03.jpg', alt: "Volunteers serving khichuri bhog" },
    { src: './photos/2018/pujo-2018-04.jpg', thumb: './photos/2018/thumbs/pujo-2018-04.jpg', alt: "The 2018 committee and friends with Ma Saraswati" },
  ] },
  { year: 2014, photos: [
    { src: './photos/2014/pujo-2014-01.jpg', thumb: './photos/2014/thumbs/pujo-2014-01.jpg', alt: "Ma Saraswati against a red shola backdrop, Puja 2014" },
    { src: './photos/2014/pujo-2014-02.jpg', thumb: './photos/2014/thumbs/pujo-2014-02.jpg', alt: "Devotees before Ma Saraswati in the pandal" },
    { src: './photos/2014/pujo-2014-03.jpg', thumb: './photos/2014/thumbs/pujo-2014-03.jpg', alt: "The priest performing the homa before Ma Saraswati" },
    { src: './photos/2014/pujo-2014-04.jpg', thumb: './photos/2014/thumbs/pujo-2014-04.jpg', alt: "Children at the drawing competition" },
    { src: './photos/2014/pujo-2014-05.jpg', thumb: './photos/2014/thumbs/pujo-2014-05.jpg', alt: "A child colouring a drawing of a drum and flowers" },
    { src: './photos/2014/pujo-2014-06.jpg', thumb: './photos/2014/thumbs/pujo-2014-06.jpg', alt: "Volunteers serving bhog" },
    { src: './photos/2014/pujo-2014-07.jpg', thumb: './photos/2014/thumbs/pujo-2014-07.jpg', alt: "Volunteers at the bhog counter" },
    { src: './photos/2014/pujo-2014-08.jpg', thumb: './photos/2014/thumbs/pujo-2014-08.jpg', alt: "A full pandal of guests sitting down to bhog" },
  ] },
  { year: 2013, photos: [
    { src: './photos/2013/pujo-2013-01.jpg', thumb: './photos/2013/thumbs/pujo-2013-01.jpg', alt: "Ma Saraswati in the 2013 pandal, Puja 2013" },
    { src: './photos/2013/pujo-2013-02.jpg', thumb: './photos/2013/thumbs/pujo-2013-02.jpg', alt: "A speaker beside Ma Saraswati" },
    { src: './photos/2013/pujo-2013-03.jpg', thumb: './photos/2013/thumbs/pujo-2013-03.jpg', alt: "Hate khori: a child writes his first letters" },
    { src: './photos/2013/pujo-2013-04.jpg', thumb: './photos/2013/thumbs/pujo-2013-04.jpg', alt: "A young artist at the drawing competition" },
    { src: './photos/2013/pujo-2013-05.jpg', thumb: './photos/2013/thumbs/pujo-2013-05.jpg', alt: "A child showing his drawing of a cow" },
    { src: './photos/2013/pujo-2013-06.jpg', thumb: './photos/2013/thumbs/pujo-2013-06.jpg', alt: "Volunteers making paper flowers for the decor" },
    { src: './photos/2013/pujo-2013-07.jpg', thumb: './photos/2013/thumbs/pujo-2013-07.jpg', alt: "Preparing the decorations in the hostel corridor" },
    { src: './photos/2013/pujo-2013-08.jpg', thumb: './photos/2013/thumbs/pujo-2013-08.jpg', alt: "Volunteers chopping vegetables for the bhog" },
    { src: './photos/2013/pujo-2013-09.jpg', thumb: './photos/2013/thumbs/pujo-2013-09.jpg', alt: "Volunteers serving bhog" },
    { src: './photos/2013/pujo-2013-10.jpg', thumb: './photos/2013/thumbs/pujo-2013-10.jpg', alt: "Serving bhog to guests" },
    { src: './photos/2013/pujo-2013-11.jpg', thumb: './photos/2013/thumbs/pujo-2013-11.jpg', alt: "The team beside the bhog pot" },
    { src: './photos/2013/pujo-2013-12.jpg', thumb: './photos/2013/thumbs/pujo-2013-12.jpg', alt: "Friends enjoying the bhog together" },
    { src: './photos/2013/pujo-2013-13.jpg', thumb: './photos/2013/thumbs/pujo-2013-13.jpg', alt: "A music performance on the cultural evening" },
    { src: './photos/2013/pujo-2013-14.jpg', thumb: './photos/2013/thumbs/pujo-2013-14.jpg', alt: "The team with Ma Saraswati" },
    { src: './photos/2013/pujo-2013-15.jpg', thumb: './photos/2013/thumbs/pujo-2013-15.jpg', alt: "Friends with Ma Saraswati outdoors" },
    { src: './photos/2013/pujo-2013-16.jpg', thumb: './photos/2013/thumbs/pujo-2013-16.jpg', alt: "Everyone together for a group photo" },
  ] },
];

export const currentTeam = {
  year: 2027,
  president: 'Prof. Amartya Mukhopadhyay',
  groups: [
    { role: 'Student General Secretaries', people: ['Mahima Saha', 'Supriyo Samanta'] },
    { role: 'Finance', people: ['Indrashis Gain', 'Sayak Datta', 'Sumit Garai', 'Milan Khanda', 'Soumitro Mukherjee'] },
    { role: 'Logistics', people: ['Ayan Pal', 'Shirshendu Laha'] },
    { role: 'Cultural', people: ['Swarnali Bhattacharyya', 'Jiya Sarkar', 'Biswarup Das'] },
    { role: 'Decoration', people: ['Soumili Dutta', 'Chandreyee Sarkar'] },
    { role: 'Magazine · Swar o Lipi', people: ['Swarnila Panigrahi'] },
    { role: 'Sponsorship', people: ['Rajdeep Poulik'] },
    { role: 'Website', people: ['Supriyo Samanta', 'Arka Bisui'] },
  ],
};

// Committee portraits shown before each name on the Teams page. Anyone not listed gets their initials.
// To add one: put a square photo in public/photos/team/ and add the name here exactly as it is spelled above.
export const memberPhotos = {
  'Arka Bisui': './photos/team/arka-bisui.jpg',
  'Jiya Sarkar': './photos/team/jiya-sarkar.jpg',
  'Soumitro Mukherjee': './photos/team/soumitro-mukherjee.jpg',
  'Sumit Garai': './photos/team/sumit-garai.jpg',
  'Sayak Datta': './photos/team/sayak-datta.jpg',
  'Swarnali Bhattacharyya': './photos/team/swarnali-bhattacharyya.jpg',
  'Ayan Pal': './photos/team/ayan-pal.jpg',
  'Shirshendu Laha': './photos/team/shirshendu-laha.jpg',
  'Chandreyee Sarkar': './photos/team/chandreyee-sarkar.jpg',
  'Supriyo Samanta': './photos/team/supriyo-samanta.jpg',
  'Rajdeep Poulik': './photos/team/rajdeep-poulik.jpg',
  'Indrashis Gain': './photos/team/indrashis-gain.jpg',
  'Soumili Dutta': './photos/team/soumili-dutta.jpg',
  'Swarnila Panigrahi': './photos/team/swarnila-panigrahi.jpg',
  'Mahima Saha': './photos/team/mahima-saha.jpg',
  'Milan Khanda': './photos/team/milan-khanda.jpg',
  'Biswarup Das': './photos/team/biswarup-das.jpg',
  'Prof. Amartya Mukhopadhyay': './photos/team/amartya-mukhopadhyay.jpg',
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
  // Year of the first puja on campus (used in the History intro).
  founded: { year: 1958 },
  origin: [
    'The history of Saraswati Puja at IIT Bombay goes back to the very beginning of the Indian Institute of Technology Bombay, in 1958. The first puja on the campus was started at the staff quarters, and from that beginning it has grown every year with the help and support of the members of the IIT Bombay family.',
    'Last year more than 5,000 people were involved in making the occasion a great success. Faculty, researchers, academic and non-academic staff and the students of IIT Bombay take part together, making the puja a meeting place for many cultures and giving it the true spirit of community life.',
  ],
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
  maintainedBy: ['Supriyo Samanta', 'Arka Bisui'],
};

// Sponsorship page. Add a sponsor as { name, logo: './photos/sponsors/<file>.png', url, tier } and it
// appears on the sponsor wall; while the list is empty the wall invites the first sponsor instead.
export const sponsorship = {
  contactName: 'Rajdeep Poulik',
  // Past sponsors. Add one as { name, logo: './photos/sponsors/<file>.jpg', url, bg }; url and bg are optional.
  // bg colours the whole card, for logos made for a dark or coloured ground. Without a logo the card shows the name.
  sponsors: [
    { name: 'Canara Bank', logo: './photos/sponsors/canara-bank.jpg' },
    { name: 'SBI Mutual Fund', logo: './photos/sponsors/sbi-mutual-fund.jpg' },
    { name: 'Bank of Baroda', logo: './photos/sponsors/bank-of-baroda.jpg', bg: '#FFFFFF' },
    { name: 'Epsilon Advanced Materials', logo: './photos/sponsors/epsilon.png' },
    { name: 'Amara Raja', logo: './photos/sponsors/amara-raja.jpg', bg: '#000000' },
    { name: 'MatLabs', logo: './photos/sponsors/matlabs.svg' },
    { name: 'BioLogic', logo: './photos/sponsors/biologic.png', bg: '#000000' },
    { name: 'MBraun', logo: './photos/sponsors/mbraun.svg' },
    { name: 'Chemtek', logo: './photos/sponsors/chemtek.jpg', bg: '#FFFFFF' },
    { name: 'Siddhi Lab', logo: './photos/sponsors/siddhi-lab.jpg', bg: '#FFFFFF' },
    { name: 'CBS Publishers & Distributors', logo: './photos/sponsors/cbs-publishers.jpg' },
    { name: 'boookD.com', logo: './photos/sponsors/boookd.jpg', bg: '#FFFFDE' },
    { name: 'Chheda Copy Center', logo: './photos/sponsors/chheda-copy-center.jpg', bg: '#FFFFFF' },
    { name: 'A V Print Vision', logo: './photos/sponsors/av-print-vision.png' },
    { name: 'Bijoli Grill', logo: './photos/sponsors/bijoli-grill.png', bg: '#808080' },
    { name: 'Aahare Kolkata', logo: './photos/sponsors/aahare-kolkata.jpg' },
    { name: 'Calcutta Chronicles', logo: './photos/sponsors/calcutta-chronicles.jpg', bg: '#006F5E' },
    { name: 'China Valley', logo: './photos/sponsors/china-valley.jpg', bg: '#3C3D3F' },
    { name: 'Maa Durga Caterers & Sweets', logo: './photos/sponsors/maa-durga-caterers.jpg' },
    { name: 'Pooja Bengali Sweets', logo: './photos/sponsors/pooja-bengali-sweets.jpg', bg: '#FFFFFF' },
    { name: 'Powai Sweet & Milk Centre', logo: './photos/sponsors/powai-sweet.jpg' },
    { name: 'Rajkumar Yadav Fast Food Corner', logo: './photos/sponsors/rajkumar-yadav.jpg' },
    { name: 'Akriti, Kolkata Handloom & Handicrafts', logo: './photos/sponsors/akriti.jpg', bg: '#FFFFFF' },
    { name: 'Madhumita Paul’s Kolkata Collection', logo: './photos/sponsors/madhumita-paul.jpg' },
    { name: 'Beads and Threads', logo: './photos/sponsors/beads-and-threads.jpg' },
  ],
  audience: [
    'Students, faculty and staff of IIT Bombay',
    'Families living on campus and in Powai',
    'Alumni who return for the puja every year',
    'Visitors from across Mumbai’s Bengali community',
  ],
  // Tiers and prices from the committee's sponsorship pitch.
  tiers: [
    { name: 'Platinum', bn: 'প্ল্যাটিনাম', price: '₹1,00,000', perks: ['Entry gate branding', 'Stall, 5 × 10 ft', 'Banner, 6 × 8 ft, and a digital standee advert', 'Advert in the website, e-magazine and printed magazine'] },
    { name: 'Gold', bn: 'গোল্ড', price: '₹75,000', perks: ['Stall, 5 × 10 ft', 'Banner (6 × 8 ft) or a digital standee advert', 'Advert in the website, e-magazine and printed magazine'] },
    { name: 'Silver', bn: 'সিলভার', price: '₹50,000', perks: ['Two banners, 6 × 8 ft and 4 × 6 ft', 'Advert in the website, e-magazine and printed magazine'] },
    { name: 'Bronze', bn: 'ব্রোঞ্জ', price: '₹25,000', perks: ['Banner (4 × 6 ft) or a digital standee advert', 'Advert in the website, e-magazine and printed magazine'] },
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
  { id: 'sponsorship', label: 'Sponsorship' },
  { id: 'venue', label: 'Venue' },
];
