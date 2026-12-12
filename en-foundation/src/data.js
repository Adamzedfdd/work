// All site content in one place. Facts come from the foundation's Instagram, Linktree and earlier site drafts.
// Edit here; the 3D house, the room cards, the programme and the join section all read from this file.

export const LINKS = {
  whatsappGroup: 'https://chat.whatsapp.com/L5SU9z7dGR69SdEskRrHF6',
  whatsappChat: 'https://api.whatsapp.com/send?phone=212663099950',
  call: 'https://calendly.com/theenfoundation/30min',
  email: 'mailto:theenfoundation@gmail.com',
  emailText: 'theenfoundation@gmail.com',
  phone: 'tel:+212663099950',
  phoneText: '+212 663 099 950',
  instagram: 'https://www.instagram.com/theen.foundation/',
  substack: 'https://substack.com/@theenfoundation',
  x: 'https://x.com/TheENFoundation',
};

// Pillars = rooms of the house. `room` keys match the 3D model (src/scene/house.js).
export const ROOMS = [
  {
    key: 'courtyard', no: '00', name: 'The Courtyard', pillar: 'Who we are',
    tag: 'Where every conversation begins',
    text: 'The EN Foundation is an international diplomatic organization led by youth, for youth. We believe young people should not wait on the sidelines of world affairs: they belong in the room where dialogue happens.',
    points: ['Direct dialogue with embassies, consulates and cultural institutions', 'Public events on diplomacy, leadership and culture', 'Workshops that make diplomacy accessible to all youth', 'A special commitment to bringing more women into diplomacy'],
    photo: 'photos/residence-gathering.jpg',
  },
  {
    key: 'hall', no: '01', name: 'The Dialogue Hall', pillar: 'Diplomatic Dialogue',
    tag: 'A seat at the table',
    text: 'Spaces where youth sit across the table from diplomats, ambassadors and policymakers, and speak.',
    points: ['Panels with diplomats and policymakers', 'Live Q&A with every audience', 'Networking across cultures and generations'],
    photo: 'photos/two-moroccos-panel.jpg',
  },
  {
    key: 'studio', no: '02', name: 'The Youth Studio', pillar: 'Youth Empowerment',
    tag: 'Ambition into capability',
    text: 'Leadership training, public speaking and civic engagement that turn ambition into capability.',
    points: ['Leadership and public-speaking workshops', 'Education and youth policy sessions', 'Youth-led teams in six departments'],
    photo: 'photos/cayp-youth-day.jpg',
  },
  {
    key: 'salon', no: '03', name: 'The Salon', pillar: 'Women in Diplomacy',
    tag: 'More women in the room',
    text: 'Making diplomacy genuinely accessible to women through dedicated programmes, mentorship and visibility.',
    points: ['Mornings hosted with embassies', 'Interactive diplomatic workshops', 'Open discussions on access and representation'],
    photo: 'photos/embassy-ireland-visit.jpg',
  },
  {
    key: 'gallery', no: '04', name: 'The Gallery', pillar: 'Cultural Exchange',
    tag: 'History as a bridge',
    text: 'Celebrating the friendships between nations: history, art and culture as instruments of peace.',
    points: ['1777: Morocco, the first country to recognise American independence', 'Throne Day · 30 July', 'Revolution of the King and the People · 20 August', 'Youth Day · 21 August'],
    photo: 'photos/poster-1777.jpg',
  },
];

// Status (upcoming / past) is worked out from the date when the page loads. `date: null` = date to be announced.
export const EVENTS = [
  {
    room: 'gallery', title: 'Official Launch & Irish Heritage Episode', date: null, time: null,
    place: 'Details on registration', partner: null, format: 'In person',
    text: 'The official launch of the foundation, with an episode dedicated to Irish heritage.',
    register: 'https://forms.gle/Fe2Hp1o6N2C31ZEe8', photo: 'photos/ambassador-founders.jpg',
  },
  {
    room: 'salon', title: 'Women Shape Diplomacy', date: '2026-10-12', time: null,
    place: 'Embassy of Ireland, Rabat', partner: 'Embassy of Ireland in Morocco', format: 'In person',
    text: 'A morning of diplomacy, leadership and connection: an introduction to the foundation, an interactive diplomatic workshop and an open discussion on making diplomacy more accessible to women.',
    register: 'https://forms.gle/nGnLTy9AUkRN4j5T6', photo: 'photos/embassy-ireland-visit.jpg',
  },
  {
    room: 'hall', title: 'Two Moroccos: 250 Years of Friendship', subtitle: 'From a Sultan to a Town', date: '2026-10-09', time: '15:00',
    place: 'Dar America, Casablanca', partner: 'U.S. Consulate General Casablanca', format: 'In person · 90 minutes',
    text: 'Morocco was the first country to recognise American independence, in 1777. An evening celebrating 250 years of friendship: a historical timeline, an expert panel, live Q&A and networking.',
    register: null, photo: 'photos/two-moroccos-group.jpg',
  },
  {
    room: 'studio', title: 'International Youth Day', subtitle: 'Empowering youth through education and engagement', date: '2026-08-12', time: null,
    place: 'Online', partner: 'CA Youth Parliament', format: 'Virtual',
    text: 'An afternoon on youth leadership and education, with segments on Education & Youth Policy and on Mental Health & Sports.',
    register: null, photo: 'photos/cayp-youth-day.jpg',
  },
];

// Seats around the table in the Dialogue Hall. `flag` = canvas flag drawn in textures.js.
export const PARTNERS = [
  { name: 'U.S. Consulate General', short: 'U.S. Consulate', place: 'Casablanca', flag: 'us', note: 'Partner for Two Moroccos: 250 Years of Friendship.' },
  { name: 'Dar America', short: 'Dar America', place: 'Casablanca', flag: 'us', note: 'Venue partner and cultural bridge between Morocco and the United States.' },
  { name: 'Embassy of Ireland in Morocco', short: 'Embassy of Ireland', place: 'Rabat', flag: 'ie', note: 'Partner for Women Shape Diplomacy.' },
  { name: 'CA Youth Parliament', short: 'CA Youth Parliament', place: 'International', flag: 'blue', note: 'Co-host of our International Youth Day programme.' },
  { name: 'Fulbright Morocco', short: 'Fulbright Morocco', place: 'Morocco', flag: 'ma', note: 'Educational exchange partner.' },
  { name: 'Moroccan Youth Diplomats', short: 'Youth Diplomats', place: 'Morocco', flag: 'ma', note: 'Partner youth organisation advancing diplomacy among Moroccan youth.' },
  { name: 'The EN Foundation', short: 'The EN Foundation', place: 'Host', flag: 'en', note: 'Diplomacy, by youth, for youth.', host: true },
];

export const TEAM = [
  { name: 'Nahla El Ghoumari', role: 'Founder & President', text: 'Founded the EN Foundation to open the world of diplomacy to young people. Leads its vision, partnerships and flagship events.' },
  { name: 'Yasmin Pani', role: 'Co-founder · Head of Admissions & Registration', text: 'Co-founded the foundation and leads admissions and registration, building the community of young diplomats at its heart.' },
];

export const VOICES = [
  ['Amb. Helena Nolan', 'Ambassador of Ireland to Morocco'],
  ['Khadija Oum Bachair El Morabit', 'Speaker · Two Moroccos'],
  ['Errachid Montassir', 'Speaker · Two Moroccos'],
  ['David Loren Bass', 'Artist · video message from the US'],
  ['Tazhibay Abylaikhan', 'Chairman, CA Youth Parliament'],
  ['Ryan Kirk', 'Personal development speaker'],
  ['Hanafi Zakaria', 'Former Colonel · Speaker'],
  ['Nidal Cherkaoui Benali', 'Youth advocacy speaker'],
];

// Recruiting: each department links to its application form (from the Linktree).
export const DEPARTMENTS = [
  ['Presidential Assistant', 'https://forms.gle/ZLdg6jKnPmw4ktnE8'],
  ['Magazine & Content', 'https://forms.gle/3DhGzk1uLh9XkjPW7'],
  ['Marketing & Communication', 'https://forms.gle/owWg3AhMCRoRqcDU9'],
  ['Legal & Compliance', 'https://forms.gle/U1AMHwMXNrGhL8ir9'],
  ['Academics & Programs', 'https://forms.gle/wB2zogNDtwfijsLr6'],
  ['Admissions & Registrations', 'https://forms.gle/Eb1HprRAKgx3tfyq6'],
];

export const MOMENTS = [
  ['photos/two-moroccos-group.jpg', 'Two Moroccos · Dar America, Casablanca'],
  ['photos/two-moroccos-panel.jpg', 'Panel · Two Moroccos'],
  ['photos/ambassador-founders.jpg', 'With Ambassador Helena Nolan'],
  ['photos/embassy-ireland-visit.jpg', 'Embassy of Ireland, Rabat'],
  ['photos/residence-gathering.jpg', 'Founders and guests'],
  ['photos/handshake.jpg', 'Building partnerships'],
];
