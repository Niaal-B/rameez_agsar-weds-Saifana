export const invitation = {
  bismillah: 'بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ',
  bismillahTranslation: 'In the name of Allah, the Most Beneficent, the Most Merciful',
  tagline: ['Together', 'in faith'],
  bride: 'Saifana',
  groom: 'Rameez Agzar',
  ceremony: 'Nikah',
  dateShort: '09 · 01 · 2027',
  dateLong: '9 January 2027',
  dateIso: '2027-01-09',
  time: 'Saturday · After Maghrib',
  venueLabel: 'Venue:',
  venue: 'Jasmin Mazil',
  ctaLabel: 'Open Invitation',
  ctaSub: 'Insha Allah',
  ctaHint: 'Tap to begin',
  countdownTarget: '2027-01-09T18:30:00+05:30'
};

export const heroCard = {
  bismillahLines: ['IN THE NAME OF ALLAH, THE MOST', 'BENEFICENT AND MERCIFUL'],
  hosts: 'Mr. Muhammed Salim & Mrs. Rabiya',
  address: 'Jasmin Manzil, Haddad Nagar, Bekal',
  mobile: 'MOB: 9496925933, 9446668844',
  inviteLines: [
    'We Cordially Invite You and Your Family to The',
    'Wedding Ceremony of Our Beloved Son'
  ],
  groom: 'Rameez Agzar',
  groomGrandparents: [
    'Grand S/o Late Kalanad Moidu, Late Kadeeja',
    '& Late Mudiakal Abbas, Beefathima'
  ],
  bride: 'Ayshath Saifana',
  brideParents: [
    'D/o Mr. Muhammed K & Mrs. Thahira. M',
    'Nellikad House, Povval, PO Muliyar, Kasaragod'
  ],
  inshaAllah: 'Insha Allah',
  ceremonyLine: 'Nikah After Maghrib',
  date: {
    month: 'JAN',
    dayOfWeek: 'SATURDAY',
    day: '09',
    time: 'AT 6:30 PM',
    year: '2027'
  },
  reception: 'Reception at our residence After Nikah',
  bestWishes: 'Best wishes from: Friends & Relatives'
};

// Background song (YouTube), starts when the invitation is opened
export const music = {
  youtubeId: 'wlaZSx6tqRo',
  startSeconds: 92
};

// Creator credit shown on the intro screen and footer
export const creator = {
  label: 'Crafted by',
  handle: '@niaal._',
  url: 'https://www.instagram.com/niaal._/'
};

export const images = {
  doors: '/doors.jpg',
  card: '/card.jpg',
  backdrop: '/backdrop.jpg',
  // Couple photo shown after the opening card; set to '' to hide the section
  couple: '/couple.jpg'
};

export const invitationMessage = [
{ text: 'In the name of Allah, the Most Beneficent, the Most Merciful. Mr. Muhammed Saleem & Mrs. Rabiya K cordially invite you to the Nikah of their son ' },
{ text: 'Rameez Agzar', emphasis: true },
{ text: ' with ' },
{ text: 'Saifana', emphasis: true },
{ text: ' (D/O Mr. Muhammed K & Mrs. Thahira M). Your gracious presence and prayers will make our celebration truly blessed.' }];


export const keyDetails: ReadonlyArray<{icon: 'calendar' | 'clock' | 'pin' | 'moon'; label: string; value: string; note: string;}> = [];

export const timeline = [
{
  date: 'Saturday, 9 January 2027 · Insha Allah',
  title: 'Nikah',
  time: 'After Maghrib',
  place: 'Jasmin Mazil, Bekal, Haddad Nagar',
  description: 'Solemnised according to Islamic traditions and sacred wedding rituals.'
}];


export const couple = {
  groom: {
    role: 'The Groom',
    name: 'Rameez Agzar',
    lines: ['Son of Mr. Muhammed Saleem & Mrs. Rabiya K']
  },
  bride: {
    role: 'The Bride',
    name: 'Saifana',
    lines: ['Daughter of Mr. Muhammed K & Mrs. Thahira M']
  }
};

export const hosts: {first: string;second: string;address: string;phone?: string;note: string;} = {
  first: 'Kadeejath Rila Fathima',
  second: 'Ayshath Maziya Sherin',
  address: 'Jasmin Mazil, Bekal, Haddad Nagar',
  note: 'together with their families, relatives and well-wishers.'
};

export const events = [
{
  label: 'Nikah',
  day: 'Saturday',
  date: '9 January 2027',
  time: 'After Maghrib',
  venue: 'Jasmin Mazil',
  place: 'Bekal, Haddad Nagar',
  description: "Join us for the sacred Nikah ceremony as we begin our journey together with Allah's blessings.",
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Jasmin+Mazil+Bekal+Haddad+Nagar'
}];


export const closing = {
  blessing: 'May Almighty Allah bless this union with health, harmony, peace and happiness for a lifetime.',
  dates: 'Nikah · 9 January 2027 · After Maghrib'
};

export const rsvp = {
  eyebrow: 'Kindly Respond',
  title: 'RSVP',
  subtitle: 'Your presence and prayers mean the world to us. Please let us know if you will be joining.',
  endpoint: import.meta.env.VITE_RSVP_ENDPOINT ?? '',
  successTitle: 'JazakAllahu Khayran',
  successMessage: 'Thank you for your response. We look forward to celebrating with you, Insha Allah.'
};

export const wishesConfig = {
  eyebrow: 'Blessings & Prayers',
  title: 'Warm Wishes',
  subtitle: 'Heartfelt duas and messages from family and friends.',
  emptyMessage: 'Be the first to share your duas and blessings in the RSVP form above.'
};
